<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/auth')]
class AuthController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private UserPasswordHasherInterface $hasher,
        private ValidatorInterface $validator,
    ) {}

    #[Route('/register', name: 'auth_register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        // Validation basique
        $required = ['email', 'password', 'prenom', 'nom', 'telephone'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                return $this->json(['message' => "Le champ '$field' est obligatoire."], 400);
            }
        }

        // Vérifier email unique
        $existing = $this->em->getRepository(User::class)->findOneBy(['email' => $data['email']]);
        if ($existing) {
            return $this->json(['message' => 'Cet email est déjà utilisé.'], 409);
        }

        $user = new User();
        $user->setEmail($data['email']);
        $user->setUsername($data['email']); // username = email
        $user->setPrenom($data['prenom']);
        $user->setNom($data['nom']);
        $user->setTelephone($data['telephone']);
        $user->setRoles(['ROLE_PRESTATAIRE']);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->setPassword($this->hasher->hashPassword($user, $data['password']));

        $this->em->persist($user);
        $this->em->flush();

        return $this->json([
            'message' => 'Compte créé avec succès.',
            'user' => $this->serializeUser($user),
        ], 201);
    }

    #[Route('/me', name: 'auth_me', methods: ['GET'])]
    public function me(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        if (!$user) {
            return $this->json(['message' => 'Non authentifié.'], 401);
        }
        return $this->json($this->serializeUser($user));
    }

    private function serializeUser(User $user): array
    {
        $roles = $user->getRoles();
        $role = 'ROLE_USER';
        if (in_array('ROLE_ADMIN', $roles)) {
            $role = 'ROLE_ADMIN';
        } elseif (in_array('ROLE_PRESTATAIRE', $roles)) {
            $role = 'ROLE_PRESTATAIRE';
        }
        return [
            'id'        => $user->getId(),
            'email'     => $user->getEmail(),
            'prenom'    => $user->getPrenom(),
            'nom'       => $user->getNom(),
            'telephone' => $user->getTelephone(),
            'role'      => $role,
        ];
    }
}
