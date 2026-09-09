<?php

namespace App\Entity;

use App\Repository\PaiementRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: PaiementRepository::class)]
class Paiement
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: Prestataire::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?Prestataire $prestataire = null;

    #[ORM\Column]
    private ?int $montant = null;

    #[ORM\Column(length: 50)]
    private ?string $moyen = null;

    #[ORM\Column(length: 50)]
    private ?string $statut = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $transactionId = null;

    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    public function getId(): ?int { return $this->id; }
    public function getPrestataire(): ?Prestataire { return $this->prestataire; }
    public function setPrestataire(?Prestataire $p): static { $this->prestataire = $p; return $this; }
    public function getMontant(): ?int { return $this->montant; }
    public function setMontant(int $m): static { $this->montant = $m; return $this; }
    public function getMoyen(): ?string { return $this->moyen; }
    public function setMoyen(string $m): static { $this->moyen = $m; return $this; }
    public function getStatut(): ?string { return $this->statut; }
    public function setStatut(string $s): static { $this->statut = $s; return $this; }
    public function getTransactionId(): ?string { return $this->transactionId; }
    public function setTransactionId(?string $t): static { $this->transactionId = $t; return $this; }
    public function getCreatedAt(): ?\DateTimeImmutable { return $this->createdAt; }
    public function setCreatedAt(\DateTimeImmutable $c): static { $this->createdAt = $c; return $this; }
}
