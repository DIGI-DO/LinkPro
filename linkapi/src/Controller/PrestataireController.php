<?php

namespace App\Controller;

use App\Entity\Prestataire;
use App\Entity\User;
use App\Repository\PrestataireRepository;
use App\Entity\Avis;
use App\Repository\AvisRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api')]
class PrestataireController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private PrestataireRepository $repo,
        private AvisRepository $avisRepo,
    ) {}

    // GET /api/prestataires — recherche avec filtres
    #[Route('/prestataires', name: 'prestataires_list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $q         = $request->query->get('q', '');
        $categorie = $request->query->get('categorie', '');
        $zone      = $request->query->get('zone', '');
        $noteMin   = $request->query->get('note_min', '');
        $sort      = $request->query->get('sort', 'note');
        $page      = max(1, (int) $request->query->get('page', 1));
        $limit     = 12;

        $qb = $this->em->createQueryBuilder()
            ->select('p', 'c', 'z')
            ->from(Prestataire::class, 'p')
            ->join('p.categorie', 'c')
            ->join('p.zone', 'z')
            ->where('p.statut = :statut')
            ->setParameter('statut', 'actif');

        if ($q) {
            $qb->andWhere('p.nomActivite LIKE :q OR p.description LIKE :q')
               ->setParameter('q', "%$q%");
        }

        if ($categorie) {
            $qb->andWhere('c.slug = :cat')->setParameter('cat', $categorie);
        }

        if ($zone) {
            $zones = explode(',', $zone);
            $qb->andWhere('z.id IN (:zones)')->setParameter('zones', $zones);
        }

        if ($noteMin) {
            $qb->andWhere('p.notesMoyenne >= :note')->setParameter('note', (float) $noteMin);
        }

        // Tri
        match ($sort) {
            'recent' => $qb->orderBy('p.createdAt', 'DESC'),
            'avis'   => $qb->orderBy('p.nombreAvis', 'DESC'),
            default  => $qb->orderBy('p.estVedette', 'DESC')->addOrderBy('p.notesMoyenne', 'DESC'),
        };

        $total = count($qb->getQuery()->getResult());
        $items = $qb->setFirstResult(($page - 1) * $limit)
                    ->setMaxResults($limit)
                    ->getQuery()
                    ->getResult();

        return $this->json([
            'items'      => array_map([$this, 'serializeCard'], $items),
            'total'      => $total,
            'page'       => $page,
            'totalPages' => (int) ceil($total / $limit),
        ]);
    }

    // GET /api/prestataires/me
    #[Route('/prestataires/me', name: 'prestataire_me', methods: ['GET'])]
    public function me(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        $p = $this->repo->findOneBy(['user' => $user]);
        if (!$p) return $this->json(['message' => 'Profil prestataire introuvable.'], 404);
        return $this->json($this->serializeFull($p));
    }

    // GET /api/prestataires/{id}
    #[Route('/prestataires/{id}', name: 'prestataire_show', methods: ['GET'])]
    public function show(int $id): JsonResponse
    {
        $p = $this->repo->find($id);
        if (!$p || $p->getStatut() !== 'actif') {
            return $this->json(['message' => 'Prestataire introuvable.'], 404);
        }
        // Incrémenter les vues
        $p->setVuesMois(($p->getVuesMois() ?? 0) + 1);
        $this->em->flush();
        return $this->json($this->serializeFull($p));
    }

    // POST /api/prestataires
    #[Route('/prestataires', name: 'prestataire_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        $data = json_decode($request->getContent(), true);

        // Un user ne peut avoir qu'un seul profil
        if ($this->repo->findOneBy(['user' => $user])) {
            return $this->json(['message' => 'Vous avez déjà un profil prestataire.'], 409);
        }

        $p = new Prestataire();
        $p->setUser($user);
        $this->hydrate($p, $data);
        $p->setStatut('en_attente');
        $p->setCreatedAt(new \DateTimeImmutable());

        $this->em->persist($p);
        $this->em->flush();

        return $this->json($this->serializeFull($p), 201);
    }

    // PUT /api/prestataires/{id}
    #[Route('/prestataires/{id}', name: 'prestataire_update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        $p = $this->repo->find($id);

        if (!$p) return $this->json(['message' => 'Introuvable.'], 404);
        if ($p->getUser()->getId() !== $user->getId() && !in_array('ROLE_ADMIN', $user->getRoles())) {
            return $this->json(['message' => 'Accès refusé.'], 403);
        }

        $data = json_decode($request->getContent(), true);
        $this->hydrate($p, $data);
        $this->em->flush();

        return $this->json($this->serializeFull($p));
    }

    // GET /api/prestataires/{id}/avis
    #[Route('/prestataires/{id}/avis', name: 'prestataire_avis', methods: ['GET'])]
    public function avis(int $id): JsonResponse
    {
        $avis = $this->avisRepo->findBy(
            ['prestataireId' => $id, 'valide' => true],
            ['createdAt' => 'DESC']
        );
        return $this->json(array_map(fn($a) => [
            'id'         => $a->getId(),
            'nomAuteur'  => $a->getNomAuteur(),
            'note'       => $a->getNote(),
            'commentaire'=> $a->getCommentaire(),
            'createdAt'  => $a->getCreatedAt()?->format('c'),
        ], $avis));
    }

    // POST /api/prestataires/{id}/avis
    #[Route('/prestataires/{id}/avis', name: 'prestataire_avis_create', methods: ['POST'])]
    public function createAvis(int $id, Request $request): JsonResponse
    {

        $data = json_decode($request->getContent(), true);
        $a = new Avis();
        $a->setPrestataireId($id);
        $a->setNomAuteur($data['nom_auteur'] ?? 'Anonyme');
        $a->setNote((int) ($data['note'] ?? 5));
        $a->setCommentaire($data['commentaire'] ?? '');
        $a->setValide(false); // en attente de validation admin
        $a->setCreatedAt(new \DateTimeImmutable());
        $this->em->persist($a);
        $this->em->flush();
        return $this->json(['message' => 'Avis soumis, en attente de validation.'], 201);
    }

    // --- Helpers ---

    private function hydrate(Prestataire $p, array $data): void
    {
        if (isset($data['nomActivite']))  $p->setNomActivite($data['nomActivite']);
        if (isset($data['description']))  $p->setDescription($data['description']);
        if (isset($data['adresse']))      $p->setAdresse($data['adresse']);
        if (isset($data['whatsapp']))     $p->setWhatsapp($data['whatsapp']);
        if (isset($data['facebook']))     $p->setFacebook($data['facebook']);
        if (isset($data['instagram']))    $p->setInstagram($data['instagram']);
        if (isset($data['tiktok']))       $p->setTiktok($data['tiktok']);
        if (isset($data['categorieId'])) {
            $cat = $this->em->find(\App\Entity\Categorie::class, $data['categorieId']);
            if ($cat) $p->setCategorie($cat);
        }
        if (isset($data['zoneId'])) {
            $zone = $this->em->find(\App\Entity\Zone::class, $data['zoneId']);
            if ($zone) $p->setZone($zone);
        }
    }

    private function serializeCard(Prestataire $p): array
    {
        return [
            'id'           => $p->getId(),
            'prenom'       => $p->getUser()?->getPrenom(),
            'nom'          => $p->getUser()?->getNom(),
            'nomActivite'  => $p->getNomActivite(),
            'description'  => $p->getDescription(),
            'photoUrl'     => $p->getPhotoUrl(),
            'estVedette'   => $p->isEstVedette(),
            'estVerifie'   => $p->isEstVerifie(),
            'notesMoyenne' => $p->getNotesMoyenne(),
            'nombreAvis'   => $p->getNombreAvis(),
            'telephone'    => $p->getUser()?->getTelephone(),
            'whatsapp'     => $p->getWhatsapp(),
            'categorie'    => $p->getCategorie() ? ['id' => $p->getCategorie()->getId(), 'nom' => $p->getCategorie()->getNom(), 'slug' => $p->getCategorie()->getSlug()] : null,
            'zone'         => $p->getZone() ? ['id' => $p->getZone()->getId(), 'nom' => $p->getZone()->getNom()] : null,
        ];
    }

    private function serializeFull(Prestataire $p): array
    {
        return array_merge($this->serializeCard($p), [
            'adresse'          => $p->getAdresse(),
            'facebook'         => $p->getFacebook(),
            'instagram'        => $p->getInstagram(),
            'tiktok'           => $p->getTiktok(),
            'statut'           => $p->getStatut(),
            'vuesMois'         => $p->getVuesMois(),
            'clicsWhatsapp'    => $p->getClicsWhatsapp(),
            'anneesExperience' => $p->getAnneesExperience(),
            'services'         => $p->getServices(),
            'createdAt'        => $p->getCreatedAt()?->format('c'),
        ]);
    }
}
