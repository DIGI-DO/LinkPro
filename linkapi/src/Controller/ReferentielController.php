<?php

namespace App\Controller;

use App\Entity\Categorie;
use App\Entity\Zone;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api')]
class ReferentielController extends AbstractController
{
    public function __construct(private EntityManagerInterface $em) {}

    #[Route('/categories', name: 'categories_list', methods: ['GET'])]
    public function categories(): JsonResponse
    {
        $cats = $this->em->getRepository(Categorie::class)->findAll();
        return $this->json(array_map(fn($c) => [
            'id'    => $c->getId(),
            'nom'   => $c->getNom(),
            'icone' => $c->getIcone(),
            'slug'  => $c->getSlug(),
        ], $cats));
    }

    #[Route('/zones', name: 'zones_list', methods: ['GET'])]
    public function zones(): JsonResponse
    {
        $zones = $this->em->getRepository(Zone::class)->findAll();
        return $this->json(array_map(fn($z) => [
            'id'        => $z->getId(),
            'nom'       => $z->getNom(),
            'commune'   => $z->getCommune(),
            'latitude'  => $z->getLatitude(),
            'longitude' => $z->getLongitude(),
        ], $zones));
    }
}
