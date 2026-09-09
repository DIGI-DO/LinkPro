<?php

namespace App\Controller;

use App\Entity\Prestataire;
use App\Entity\Paiement;
use App\Entity\Avis;
use App\Entity\Categorie;
use App\Entity\Zone;
use App\Repository\PrestataireRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin')]
class AdminController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private PrestataireRepository $repo,
    ) {}

    // GET /api/admin/prestataires?statut=en_attente
    #[Route('/prestataires', name: 'admin_prestataires', methods: ['GET'])]
    public function prestataires(Request $request): JsonResponse
    {
        $statut = $request->query->get('statut');
        $criteria = $statut ? ['statut' => $statut] : [];
        $items = $this->repo->findBy($criteria, ['createdAt' => 'DESC']);

        return $this->json(array_map(fn($p) => [
            'id'          => $p->getId(),
            'prenom'      => $p->getUser()?->getPrenom(),
            'nom'         => $p->getUser()?->getNom(),
            'nomActivite' => $p->getNomActivite(),
            'statut'      => $p->getStatut(),
            'categorie'   => $p->getCategorie() ? ['nom' => $p->getCategorie()->getNom()] : null,
            'zone'        => $p->getZone() ? ['nom' => $p->getZone()->getNom()] : null,
            'createdAt'   => $p->getCreatedAt()?->format('c'),
            'notesMoyenne'=> $p->getNotesMoyenne(),
            'nombreAvis'  => $p->getNombreAvis(),
        ], $items));
    }

    // PUT /api/admin/prestataires/{id}/valider
    #[Route('/prestataires/{id}/valider', name: 'admin_valider', methods: ['PUT'])]
    public function valider(int $id): JsonResponse
    {
        $p = $this->repo->find($id);
        if (!$p) return $this->json(['message' => 'Introuvable.'], 404);
        $p->setStatut('actif');
        $this->em->flush();
        return $this->json(['message' => 'Prestataire validé.']);
    }

    // PUT /api/admin/prestataires/{id}/suspendre
    #[Route('/prestataires/{id}/suspendre', name: 'admin_suspendre', methods: ['PUT'])]
    public function suspendre(int $id): JsonResponse
    {
        $p = $this->repo->find($id);
        if (!$p) return $this->json(['message' => 'Introuvable.'], 404);
        $p->setStatut('suspendu');
        $this->em->flush();
        return $this->json(['message' => 'Prestataire suspendu.']);
    }

    // GET /api/admin/paiements
    #[Route('/paiements', name: 'admin_paiements', methods: ['GET'])]
    public function paiements(): JsonResponse
    {
        $paiements = $this->em->getRepository(Paiement::class)
            ->findBy([], ['createdAt' => 'DESC'], 50);

        return $this->json(array_map(fn($p) => [
            'id'          => $p->getId(),
            'montant'     => $p->getMontant(),
            'moyen'       => $p->getMoyen(),
            'statut'      => $p->getStatut(),
            'createdAt'   => $p->getCreatedAt()?->format('c'),
            'prestataire' => [
                'prenom' => $p->getPrestataire()?->getUser()?->getPrenom(),
                'nom'    => $p->getPrestataire()?->getUser()?->getNom(),
            ],
        ], $paiements));
    }

        // POST /api/admin/categories
    #[Route('/categories', name: 'admin_categorie_create', methods: ['POST'])]
    public function createCategorie(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        if (empty($data['nom']) || empty($data['slug'])) {
            return $this->json(['message' => 'Nom et slug obligatoires.'], 400);
        }
        $cat = new Categorie();
        $cat->setNom($data['nom']);
        $cat->setSlug($data['slug']);
        $cat->setIcone($data['icone'] ?? null);
        $this->em->persist($cat);
        $this->em->flush();
        return $this->json([
            'id'    => $cat->getId(),
            'nom'   => $cat->getNom(),
            'slug'  => $cat->getSlug(),
            'icone' => $cat->getIcone(),
        ], 201);
    }

    // DELETE /api/admin/categories/{id}
    #[Route('/categories/{id}', name: 'admin_categorie_delete', methods: ['DELETE'])]
    public function deleteCategorie(int $id): JsonResponse
    {
        $cat = $this->em->find(Categorie::class, $id);
        if (!$cat) return $this->json(['message' => 'Introuvable.'], 404);
        try {
            $this->em->remove($cat);
            $this->em->flush();
        } catch (\Exception $e) {
            return $this->json(['message' => 'Impossible de supprimer — des prestataires utilisent cette catégorie.'], 409);
        }
        return $this->json(['message' => 'Catégorie supprimée.']);
    }

    // POST /api/admin/zones
    #[Route('/zones', name: 'admin_zone_create', methods: ['POST'])]
    public function createZone(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        if (empty($data['nom'])) {
            return $this->json(['message' => 'Le nom est obligatoire.'], 400);
        }
        $zone = new Zone();
        $zone->setNom($data['nom']);
        $zone->setCommune($data['commune'] ?? $data['nom']);
        $zone->setLatitude($data['latitude'] ?? null);
        $zone->setLongitude($data['longitude'] ?? null);
        $this->em->persist($zone);
        $this->em->flush();
        return $this->json([
            'id'      => $zone->getId(),
            'nom'     => $zone->getNom(),
            'commune' => $zone->getCommune(),
        ], 201);
    }

    // DELETE /api/admin/zones/{id}
    #[Route('/zones/{id}', name: 'admin_zone_delete', methods: ['DELETE'])]
    public function deleteZone(int $id): JsonResponse
    {
        $zone = $this->em->find(Zone::class, $id);
        if (!$zone) return $this->json(['message' => 'Introuvable.'], 404);
        try {
            $this->em->remove($zone);
            $this->em->flush();
        } catch (\Exception $e) {
            return $this->json(['message' => 'Impossible de supprimer — des prestataires utilisent cette zone.'], 409);
        }
        return $this->json(['message' => 'Zone supprimée.']);
    }

    // GET /api/admin/avis — avis en attente de validation
    #[Route('/avis', name: 'admin_avis', methods: ['GET'])]
    public function avis(): JsonResponse
    {
        $avis = $this->em->getRepository(Avis::class)
            ->findBy(['valide' => false], ['createdAt' => 'DESC']);

        return $this->json(array_map(fn($a) => [
            'id'            => $a->getId(),
            'nomAuteur'     => $a->getNomAuteur(),
            'note'          => $a->getNote(),
            'commentaire'   => $a->getCommentaire(),
            'prestataireId' => $a->getPrestataireId(),
            'createdAt'     => $a->getCreatedAt()?->format('c'),
        ], $avis));
    }

    // PUT /api/admin/avis/{id}/valider
    #[Route('/avis/{id}/valider', name: 'admin_avis_valider', methods: ['PUT'])]
    public function validerAvis(int $id): JsonResponse
    {
        $avis = $this->em->getRepository(Avis::class)->find($id);
        if (!$avis) return $this->json(['message' => 'Introuvable.'], 404);
        $avis->setValide(true);

        // Recalculer la note moyenne du prestataire
        $prestataire = $this->repo->find($avis->getPrestataireId());
        if ($prestataire) {
            $tous = $this->em->getRepository(Avis::class)
                ->findBy(['prestataireId' => $avis->getPrestataireId(), 'valide' => true]);
            $moyenne = count($tous) ? array_sum(array_map(fn($a) => $a->getNote(), $tous)) / count($tous) : 0;
            $prestataire->setNotesMoyenne(round($moyenne, 1));
            $prestataire->setNombreAvis(count($tous));
        }

        $this->em->flush();
        return $this->json(['message' => 'Avis validé.']);
    }
}
