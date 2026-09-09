<?php

namespace App\Entity;

use App\Repository\PrestataireRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: PrestataireRepository::class)]
class Prestataire
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $user = null;

    #[ORM\ManyToOne(targetEntity: Categorie::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?Categorie $categorie = null;

    #[ORM\ManyToOne(targetEntity: Zone::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?Zone $zone = null;

    #[ORM\Column(length: 255)]
    private ?string $nomActivite = null;

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $description = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $photoUrl = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $adresse = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $whatsapp = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $facebook = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $instagram = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $tiktok = null;

    #[ORM\Column(length: 50, options: ['default' => 'en_attente'])]
    private ?string $statut = 'en_attente';

    #[ORM\Column(nullable: true)]
    private ?float $notesMoyenne = null;

    #[ORM\Column(options: ['default' => 0])]
    private int $nombreAvis = 0;

    #[ORM\Column(options: ['default' => false])]
    private bool $estVedette = false;

    #[ORM\Column(options: ['default' => false])]
    private bool $estVerifie = false;

    #[ORM\Column(options: ['default' => 0])]
    private int $vuesMois = 0;

    #[ORM\Column(options: ['default' => 0])]
    private int $clicsWhatsapp = 0;

    #[ORM\Column(nullable: true)]
    private ?int $anneesExperience = null;

    #[ORM\Column(type: 'json', nullable: true)]
    private ?array $services = [];

    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    public function getId(): ?int { return $this->id; }
    public function getUser(): ?User { return $this->user; }
    public function setUser(?User $user): static { $this->user = $user; return $this; }
    public function getCategorie(): ?Categorie { return $this->categorie; }
    public function setCategorie(?Categorie $categorie): static { $this->categorie = $categorie; return $this; }
    public function getZone(): ?Zone { return $this->zone; }
    public function setZone(?Zone $zone): static { $this->zone = $zone; return $this; }
    public function getNomActivite(): ?string { return $this->nomActivite; }
    public function setNomActivite(string $nomActivite): static { $this->nomActivite = $nomActivite; return $this; }
    public function getDescription(): ?string { return $this->description; }
    public function setDescription(?string $description): static { $this->description = $description; return $this; }
    public function getPhotoUrl(): ?string { return $this->photoUrl; }
    public function setPhotoUrl(?string $photoUrl): static { $this->photoUrl = $photoUrl; return $this; }
    public function getAdresse(): ?string { return $this->adresse; }
    public function setAdresse(?string $adresse): static { $this->adresse = $adresse; return $this; }
    public function getWhatsapp(): ?string { return $this->whatsapp; }
    public function setWhatsapp(?string $whatsapp): static { $this->whatsapp = $whatsapp; return $this; }
    public function getFacebook(): ?string { return $this->facebook; }
    public function setFacebook(?string $facebook): static { $this->facebook = $facebook; return $this; }
    public function getInstagram(): ?string { return $this->instagram; }
    public function setInstagram(?string $instagram): static { $this->instagram = $instagram; return $this; }
    public function getTiktok(): ?string { return $this->tiktok; }
    public function setTiktok(?string $tiktok): static { $this->tiktok = $tiktok; return $this; }
    public function getStatut(): ?string { return $this->statut; }
    public function setStatut(string $statut): static { $this->statut = $statut; return $this; }
    public function getNotesMoyenne(): ?float { return $this->notesMoyenne; }
    public function setNotesMoyenne(?float $notesMoyenne): static { $this->notesMoyenne = $notesMoyenne; return $this; }
    public function getNombreAvis(): int { return $this->nombreAvis; }
    public function setNombreAvis(int $nombreAvis): static { $this->nombreAvis = $nombreAvis; return $this; }
    public function isEstVedette(): bool { return $this->estVedette; }
    public function setEstVedette(bool $estVedette): static { $this->estVedette = $estVedette; return $this; }
    public function isEstVerifie(): bool { return $this->estVerifie; }
    public function setEstVerifie(bool $estVerifie): static { $this->estVerifie = $estVerifie; return $this; }
    public function getVuesMois(): int { return $this->vuesMois; }
    public function setVuesMois(int $vuesMois): static { $this->vuesMois = $vuesMois; return $this; }
    public function getClicsWhatsapp(): int { return $this->clicsWhatsapp; }
    public function setClicsWhatsapp(int $clicsWhatsapp): static { $this->clicsWhatsapp = $clicsWhatsapp; return $this; }
    public function getAnneesExperience(): ?int { return $this->anneesExperience; }
    public function setAnneesExperience(?int $anneesExperience): static { $this->anneesExperience = $anneesExperience; return $this; }
    public function getServices(): ?array { return $this->services; }
    public function setServices(?array $services): static { $this->services = $services; return $this; }
    public function getCreatedAt(): ?\DateTimeImmutable { return $this->createdAt; }
    public function setCreatedAt(\DateTimeImmutable $createdAt): static { $this->createdAt = $createdAt; return $this; }
}
