import type { CategoryId, ExposureId } from "./types";

export type LibraryCategory = Exclude<CategoryId, "autre">;

/**
 * Fiche botanique. Les 200 entrées constituent le catalogue de départ.
 * status "demo" = identité botanique à contrôler avant publication de conseils détaillés.
 * Ne pas présenter de consignes d'entretien non sourcées comme des faits vérifiés.
 */
export interface LibrarySheet {
  id: string;
  commonName: string;
  latinName: string;
  category: LibraryCategory;
  status: "demo" | "verifiee" | "a_verifier";
  summary: string;
  care?: {
    exposure?: ExposureId;
    watering?: string;
    soil?: string;
    hardiness?: string;
    pruning?: string;
  };
  sources: { title: string; url?: string }[];
  tags: string[];
}

export const LIBRARY_CAPACITY = 200;

const entries = [
  {
    "id": "interieur-001-monstera-deliciosa",
    "commonName": "Monstera",
    "latinName": "Monstera deliciosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-002-ficus-elastica",
    "commonName": "Caoutchouc",
    "latinName": "Ficus elastica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-003-spathiphyllum-wallisii",
    "commonName": "Fleur de lune",
    "latinName": "Spathiphyllum wallisii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-004-epipremnum-aureum",
    "commonName": "Pothos doré",
    "latinName": "Epipremnum aureum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-005-philodendron-hederaceum",
    "commonName": "Philodendron grimpant",
    "latinName": "Philodendron hederaceum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-006-zamioculcas-zamiifolia",
    "commonName": "Zamioculcas",
    "latinName": "Zamioculcas zamiifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-007-dracaena-trifasciata",
    "commonName": "Sansevière",
    "latinName": "Dracaena trifasciata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-008-chlorophytum-comosum",
    "commonName": "Chlorophytum",
    "latinName": "Chlorophytum comosum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-009-pilea-peperomioides",
    "commonName": "Pilea peperomioides",
    "latinName": "Pilea peperomioides",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-010-goeppertia-orbifolia",
    "commonName": "Calathea orbifolia",
    "latinName": "Goeppertia orbifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-011-maranta-leuconeura",
    "commonName": "Maranta leuconeura",
    "latinName": "Maranta leuconeura",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-012-alocasia-zebrina",
    "commonName": "Alocasia zebrina",
    "latinName": "Alocasia zebrina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-013-alocasia-macrorrhizos",
    "commonName": "Alocasia macrorrhizos",
    "latinName": "Alocasia macrorrhizos",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-014-anthurium-andraeanum",
    "commonName": "Anthurium",
    "latinName": "Anthurium andraeanum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-015-phalaenopsis",
    "commonName": "Orchidée papillon",
    "latinName": "Phalaenopsis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-016-schlumbergera",
    "commonName": "Cactus de Noël",
    "latinName": "Schlumbergera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-017-hatiora-gaertneri",
    "commonName": "Cactus de Pâques",
    "latinName": "Hatiora gaertneri",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-018-crassula-ovata",
    "commonName": "Crassula ovata",
    "latinName": "Crassula ovata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-019-aloe-vera",
    "commonName": "Aloe vera",
    "latinName": "Aloe vera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-020-haworthiopsis-attenuata",
    "commonName": "Haworthia zébrée",
    "latinName": "Haworthiopsis attenuata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-021-echeveria-elegans",
    "commonName": "Echeveria elegans",
    "latinName": "Echeveria elegans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-022-ficus-lyrata",
    "commonName": "Ficus lyrata",
    "latinName": "Ficus lyrata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-023-ficus-benjamina",
    "commonName": "Ficus benjamina",
    "latinName": "Ficus benjamina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-024-dracaena-reflexa-var-angustifolia",
    "commonName": "Dracaena marginata",
    "latinName": "Dracaena reflexa var. angustifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-025-dracaena-fragrans",
    "commonName": "Dragonnier parfumé",
    "latinName": "Dracaena fragrans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-026-howea-forsteriana",
    "commonName": "Kentia",
    "latinName": "Howea forsteriana",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-027-dypsis-lutescens",
    "commonName": "Areca",
    "latinName": "Dypsis lutescens",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-028-chamaedorea-elegans",
    "commonName": "Palmier chamaedorea",
    "latinName": "Chamaedorea elegans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-029-monstera-adansonii",
    "commonName": "Monstera adansonii",
    "latinName": "Monstera adansonii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-030-philodendron-birkin",
    "commonName": "Philodendron 'Birkin'",
    "latinName": "Philodendron 'Birkin'",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-031-scindapsus-pictus",
    "commonName": "Scindapsus pictus",
    "latinName": "Scindapsus pictus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-032-syngonium-podophyllum",
    "commonName": "Syngonium",
    "latinName": "Syngonium podophyllum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-033-dieffenbachia-seguine",
    "commonName": "Dieffenbachia",
    "latinName": "Dieffenbachia seguine",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-034-aglaonema-commutatum",
    "commonName": "Aglaonema",
    "latinName": "Aglaonema commutatum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-035-aspidistra-elatior",
    "commonName": "Aspidistra",
    "latinName": "Aspidistra elatior",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-036-nephrolepis-exaltata",
    "commonName": "Fougère de Boston",
    "latinName": "Nephrolepis exaltata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-037-asplenium-nidus",
    "commonName": "Fougère nid-d'oiseau",
    "latinName": "Asplenium nidus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-038-davallia-canariensis",
    "commonName": "Fougère patte de lapin",
    "latinName": "Davallia canariensis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-039-ceropegia-woodii",
    "commonName": "Ceropegia woodii",
    "latinName": "Ceropegia woodii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-040-hoya-carnosa",
    "commonName": "Hoya carnosa",
    "latinName": "Hoya carnosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-041-hoya-lanceolata-subsp-bella",
    "commonName": "Hoya bella",
    "latinName": "Hoya lanceolata subsp. bella",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-042-peperomia-obtusifolia",
    "commonName": "Peperomia obtusifolia",
    "latinName": "Peperomia obtusifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-043-peperomia-argyreia",
    "commonName": "Peperomia argyreia",
    "latinName": "Peperomia argyreia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-044-fittonia-albivenis",
    "commonName": "Fittonia",
    "latinName": "Fittonia albivenis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-045-tradescantia-zebrina",
    "commonName": "Tradescantia zebrina",
    "latinName": "Tradescantia zebrina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-046-tradescantia-pallida",
    "commonName": "Misère pourpre",
    "latinName": "Tradescantia pallida",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-047-begonia-maculata",
    "commonName": "Bégonia maculata",
    "latinName": "Begonia maculata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-048-begonia-rex-cultorum",
    "commonName": "Bégonia rex",
    "latinName": "Begonia rex-cultorum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-049-streptocarpus-ionanthus",
    "commonName": "Streptocarpus",
    "latinName": "Streptocarpus ionanthus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-050-streptocarpus-ionanthus",
    "commonName": "Violette africaine",
    "latinName": "Streptocarpus ionanthus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-051-gardenia-jasminoides",
    "commonName": "Gardenia",
    "latinName": "Gardenia jasminoides",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-052-stephanotis-floribunda",
    "commonName": "Jasmin de Madagascar",
    "latinName": "Stephanotis floribunda",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-053-mandevilla-sanderi",
    "commonName": "Dipladénia",
    "latinName": "Mandevilla sanderi",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-054-hibiscus-rosa-sinensis",
    "commonName": "Hibiscus d'intérieur",
    "latinName": "Hibiscus rosa-sinensis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-055-clivia-miniata",
    "commonName": "Clivia",
    "latinName": "Clivia miniata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-056-hippeastrum",
    "commonName": "Amaryllis",
    "latinName": "Hippeastrum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-057-cyclamen-persicum",
    "commonName": "Cyclamen persicum",
    "latinName": "Cyclamen persicum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-058-primula-obconica",
    "commonName": "Primevère des fleuristes",
    "latinName": "Primula obconica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-059-euphorbia-pulcherrima",
    "commonName": "Poinsettia",
    "latinName": "Euphorbia pulcherrima",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-060-codiaeum-variegatum",
    "commonName": "Croton",
    "latinName": "Codiaeum variegatum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-061-heptapleurum-arboricola",
    "commonName": "Schefflera",
    "latinName": "Heptapleurum arboricola",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-062-pachira-aquatica",
    "commonName": "Pachira",
    "latinName": "Pachira aquatica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-063-polyscias-fruticosa",
    "commonName": "Polyscias",
    "latinName": "Polyscias fruticosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-064-yucca-gigantea",
    "commonName": "Yucca d'intérieur",
    "latinName": "Yucca gigantea",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-065-beaucarnea-recurvata",
    "commonName": "Beaucarnea",
    "latinName": "Beaucarnea recurvata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-066-ficus-microcarpa",
    "commonName": "Ficus microcarpa",
    "latinName": "Ficus microcarpa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-067-ficus-pumila",
    "commonName": "Ficus pumila",
    "latinName": "Ficus pumila",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-068-ulmus-parvifolia",
    "commonName": "Bonsaï orme de Chine",
    "latinName": "Ulmus parvifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-069-ficus-microcarpa",
    "commonName": "Bonsaï ficus",
    "latinName": "Ficus microcarpa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-070-tillandsia-ionantha",
    "commonName": "Tillandsia",
    "latinName": "Tillandsia ionantha",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-071-guzmania-lingulata",
    "commonName": "Bromélia",
    "latinName": "Guzmania lingulata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-072-ananas-comosus",
    "commonName": "Ananas ornemental",
    "latinName": "Ananas comosus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-073-cyperus-alternifolius",
    "commonName": "Papyrus d'intérieur",
    "latinName": "Cyperus alternifolius",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-074-cyperus-zumula",
    "commonName": "Cyperus zumula",
    "latinName": "Cyperus zumula",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-075-hedera-helix",
    "commonName": "Lierre",
    "latinName": "Hedera helix",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-076-senecio-macroglossus",
    "commonName": "Lierre du Cap",
    "latinName": "Senecio macroglossus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-077-muehlenbeckia-complexa",
    "commonName": "Muehlenbeckia",
    "latinName": "Muehlenbeckia complexa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-078-rhipsalis-baccifera",
    "commonName": "Rhipsalis",
    "latinName": "Rhipsalis baccifera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-079-dischidia-nummularia",
    "commonName": "Dischidia",
    "latinName": "Dischidia nummularia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-080-aeschynanthus-radicans",
    "commonName": "Aeschynanthus",
    "latinName": "Aeschynanthus radicans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "agrumes-001-citrus-limon",
    "commonName": "Citronnier commun",
    "latinName": "Citrus × limon",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-002-citrus-meyeri",
    "commonName": "Citronnier 'Meyer'",
    "latinName": "Citrus × meyeri",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-003-citrus-limon-eureka",
    "commonName": "Citronnier 'Eureka'",
    "latinName": "Citrus × limon 'Eureka'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-004-citrus-limon-lisbon",
    "commonName": "Citronnier 'Lisbon'",
    "latinName": "Citrus × limon 'Lisbon'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-005-citrus-limon",
    "commonName": "Citronnier '4 saisons'",
    "latinName": "Citrus × limon",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-006-citrus-australasica",
    "commonName": "Citron caviar",
    "latinName": "Citrus australasica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-007-citrus-hystrix",
    "commonName": "Combava",
    "latinName": "Citrus hystrix",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-008-citrus-junos",
    "commonName": "Yuzu",
    "latinName": "Citrus junos",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-009-citrus-medica-var-sarcodactylis",
    "commonName": "Main de Bouddha",
    "latinName": "Citrus medica var. sarcodactylis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-010-citrus-medica",
    "commonName": "Cédratier",
    "latinName": "Citrus medica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-011-citrus-latifolia",
    "commonName": "Lime de Tahiti",
    "latinName": "Citrus × latifolia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-012-citrus-aurantiifolia",
    "commonName": "Limettier mexicain",
    "latinName": "Citrus × aurantiifolia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-013-citrus-sinensis",
    "commonName": "Oranger doux",
    "latinName": "Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-014-citrus-sinensis",
    "commonName": "Oranger sanguin",
    "latinName": "Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-015-citrus-sinensis-washington-navel",
    "commonName": "Oranger 'Washington Navel'",
    "latinName": "Citrus × sinensis 'Washington Navel'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-016-citrus-sinensis-valencia",
    "commonName": "Oranger 'Valencia'",
    "latinName": "Citrus × sinensis 'Valencia'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-017-citrus-clementina",
    "commonName": "Clémentinier",
    "latinName": "Citrus × clementina",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-018-citrus-reticulata",
    "commonName": "Mandarinier",
    "latinName": "Citrus reticulata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-019-citrus-unshiu",
    "commonName": "Mandarinier 'Satsuma'",
    "latinName": "Citrus unshiu",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-020-citrus-reticulata-ponkan",
    "commonName": "Mandarinier 'Ponkan'",
    "latinName": "Citrus reticulata 'Ponkan'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-021-citrus-reticulata-citrus-sinensis",
    "commonName": "Tangor 'Ortanique'",
    "latinName": "Citrus reticulata × Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-022-citrus-tangelo-minneola",
    "commonName": "Tangelo 'Minneola'",
    "latinName": "Citrus × tangelo 'Minneola'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-023-citrus-paradisi",
    "commonName": "Pomelo",
    "latinName": "Citrus × paradisi",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-024-citrus-maxima",
    "commonName": "Pamplemoussier",
    "latinName": "Citrus maxima",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-025-citrus-japonica",
    "commonName": "Kumquat rond",
    "latinName": "Citrus japonica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-026-citrus-japonica",
    "commonName": "Kumquat ovale",
    "latinName": "Citrus japonica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-027-citrus-microcarpa",
    "commonName": "Calamondin",
    "latinName": "Citrus × microcarpa",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-028-citrus-floridana",
    "commonName": "Limequat",
    "latinName": "Citrus × floridana",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-029-poncirus-trifoliata",
    "commonName": "Citronnier épineux",
    "latinName": "Poncirus trifoliata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-030-citrus-insitorum-carrizo",
    "commonName": "Citrange 'Carrizo'",
    "latinName": "Citrus × insitorum 'Carrizo'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-031-citrus-georgiana",
    "commonName": "Citrangequat",
    "latinName": "Citrus × georgiana",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-032-poncirus-trifoliata",
    "commonName": "Oranger trifolié",
    "latinName": "Poncirus trifoliata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-033-citrus-bergamia",
    "commonName": "Bergamotier",
    "latinName": "Citrus bergamia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-034-citrus-aurantium",
    "commonName": "Bigaradier",
    "latinName": "Citrus × aurantium",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-035-citrus-sinensis-tarocco",
    "commonName": "Oranger 'Tarocco'",
    "latinName": "Citrus × sinensis 'Tarocco'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-036-citrus-clementina",
    "commonName": "Clémentinier 'Fine'",
    "latinName": "Citrus × clementina",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-037-citrus-nobilis-kara",
    "commonName": "Mandarinier 'Kara'",
    "latinName": "Citrus × nobilis 'Kara'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-038-citrus-limon-femminello",
    "commonName": "Citronnier 'Femminello'",
    "latinName": "Citrus × limon 'Femminello'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-039-citrus-limon-verna",
    "commonName": "Citronnier 'Verna'",
    "latinName": "Citrus × limon 'Verna'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-040-citrus-limon-interdonato",
    "commonName": "Citronnier 'Interdonato'",
    "latinName": "Citrus × limon 'Interdonato'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "aromatiques-001-ocimum-basilicum",
    "commonName": "Basilic grand vert",
    "latinName": "Ocimum basilicum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-002-ocimum-basilicum-purpurascens",
    "commonName": "Basilic pourpre",
    "latinName": "Ocimum basilicum 'Purpurascens'",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-003-ocimum-africanum",
    "commonName": "Basilic citron",
    "latinName": "Ocimum × africanum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-004-thymus-vulgaris",
    "commonName": "Thym commun",
    "latinName": "Thymus vulgaris",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-005-thymus-citriodorus",
    "commonName": "Thym citron",
    "latinName": "Thymus × citriodorus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-006-thymus-serpyllum",
    "commonName": "Thym serpolet",
    "latinName": "Thymus serpyllum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-007-salvia-rosmarinus",
    "commonName": "Romarin",
    "latinName": "Salvia rosmarinus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-008-salvia-officinalis",
    "commonName": "Sauge officinale",
    "latinName": "Salvia officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-009-salvia-elegans",
    "commonName": "Sauge ananas",
    "latinName": "Salvia elegans",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-010-mentha-spicata",
    "commonName": "Menthe verte",
    "latinName": "Mentha spicata",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-011-mentha-piperita",
    "commonName": "Menthe poivrée",
    "latinName": "Mentha × piperita",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-012-mentha-piperita-chocolate",
    "commonName": "Menthe chocolat",
    "latinName": "Mentha × piperita 'Chocolate'",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-013-mentha-spicata-var-crispa",
    "commonName": "Menthe marocaine",
    "latinName": "Mentha spicata var. crispa",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-014-petroselinum-crispum",
    "commonName": "Persil plat",
    "latinName": "Petroselinum crispum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-015-petroselinum-crispum-var-crispum",
    "commonName": "Persil frisé",
    "latinName": "Petroselinum crispum var. crispum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-016-allium-schoenoprasum",
    "commonName": "Ciboulette",
    "latinName": "Allium schoenoprasum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-017-allium-tuberosum",
    "commonName": "Ciboule de Chine",
    "latinName": "Allium tuberosum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-018-coriandrum-sativum",
    "commonName": "Coriandre",
    "latinName": "Coriandrum sativum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-019-anethum-graveolens",
    "commonName": "Aneth",
    "latinName": "Anethum graveolens",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-020-foeniculum-vulgare",
    "commonName": "Fenouil doux",
    "latinName": "Foeniculum vulgare",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-021-artemisia-dracunculus",
    "commonName": "Estragon français",
    "latinName": "Artemisia dracunculus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-022-allium-fistulosum",
    "commonName": "Ciboule",
    "latinName": "Allium fistulosum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-023-origanum-vulgare",
    "commonName": "Origan",
    "latinName": "Origanum vulgare",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-024-origanum-majorana",
    "commonName": "Marjolaine",
    "latinName": "Origanum majorana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-025-satureja-hortensis",
    "commonName": "Sarriette des jardins",
    "latinName": "Satureja hortensis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-026-satureja-montana",
    "commonName": "Sarriette vivace",
    "latinName": "Satureja montana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-027-melissa-officinalis",
    "commonName": "Mélisse",
    "latinName": "Melissa officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-028-aloysia-citrodora",
    "commonName": "Verveine citronnelle",
    "latinName": "Aloysia citrodora",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-029-lavandula-angustifolia",
    "commonName": "Lavande vraie",
    "latinName": "Lavandula angustifolia",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-030-lavandula-intermedia",
    "commonName": "Lavandin",
    "latinName": "Lavandula × intermedia",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-031-hyssopus-officinalis",
    "commonName": "Hysope",
    "latinName": "Hyssopus officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-032-laurus-nobilis",
    "commonName": "Laurier-sauce",
    "latinName": "Laurus nobilis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-033-borago-officinalis",
    "commonName": "Bourrache",
    "latinName": "Borago officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-034-chamaemelum-nobile",
    "commonName": "Camomille romaine",
    "latinName": "Chamaemelum nobile",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-035-matricaria-chamomilla",
    "commonName": "Camomille allemande",
    "latinName": "Matricaria chamomilla",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-036-sanguisorba-minor",
    "commonName": "Pimprenelle",
    "latinName": "Sanguisorba minor",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-037-agastache-foeniculum",
    "commonName": "Agastache anisée",
    "latinName": "Agastache foeniculum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-038-perilla-frutescens",
    "commonName": "Périlla",
    "latinName": "Perilla frutescens",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-039-armoracia-rusticana",
    "commonName": "Raifort",
    "latinName": "Armoracia rusticana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-040-allium-ursinum",
    "commonName": "Ail des ours",
    "latinName": "Allium ursinum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "rosiers-001-rosa-pierre-de-ronsard",
    "commonName": "Rosier 'Pierre de Ronsard'",
    "latinName": "Rosa 'Pierre de Ronsard'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-002-rosa-graham-thomas",
    "commonName": "Rosier 'Graham Thomas'",
    "latinName": "Rosa 'Graham Thomas'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-003-rosa-iceberg",
    "commonName": "Rosier 'Iceberg'",
    "latinName": "Rosa 'Iceberg'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-004-rosa-queen-elizabeth",
    "commonName": "Rosier 'Queen Elizabeth'",
    "latinName": "Rosa 'Queen Elizabeth'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-005-rosa-the-fairy",
    "commonName": "Rosier 'The Fairy'",
    "latinName": "Rosa 'The Fairy'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-006-rosa-bonica",
    "commonName": "Rosier 'Bonica'",
    "latinName": "Rosa 'Bonica'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-007-rosa-sally-holmes",
    "commonName": "Rosier 'Sally Holmes'",
    "latinName": "Rosa 'Sally Holmes'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-008-rosa-new-dawn",
    "commonName": "Rosier 'New Dawn'",
    "latinName": "Rosa 'New Dawn'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-009-rosa-mme-alfred-carrière",
    "commonName": "Rosier 'Mme Alfred Carrière'",
    "latinName": "Rosa 'Mme Alfred Carrière'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-010-rosa-pierre-arditi",
    "commonName": "Rosier 'Pierre Arditi'",
    "latinName": "Rosa 'Pierre Arditi'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-011-rosa-papa-meilland",
    "commonName": "Rosier 'Papa Meilland'",
    "latinName": "Rosa 'Papa Meilland'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-012-rosa-eden-rose",
    "commonName": "Rosier 'Eden Rose'",
    "latinName": "Rosa 'Eden Rose'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-013-rosa-westerland",
    "commonName": "Rosier 'Westerland'",
    "latinName": "Rosa 'Westerland'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-014-rosa-leonardo-da-vinci",
    "commonName": "Rosier 'Leonardo da Vinci'",
    "latinName": "Rosa 'Leonardo da Vinci'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-015-rosa-ballerina",
    "commonName": "Rosier 'Ballerina'",
    "latinName": "Rosa 'Ballerina'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-016-rosa-félicité-et-perpétue",
    "commonName": "Rosier 'Félicité et Perpétue'",
    "latinName": "Rosa 'Félicité et Perpétue'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-017-rosa-albertine",
    "commonName": "Rosier 'Albertine'",
    "latinName": "Rosa 'Albertine'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-018-rosa-veilchenblau",
    "commonName": "Rosier 'Veilchenblau'",
    "latinName": "Rosa 'Veilchenblau'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-019-rosa-ghislaine-de-féligonde",
    "commonName": "Rosier 'Ghislaine de Féligonde'",
    "latinName": "Rosa 'Ghislaine de Féligonde'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-020-rosa-albéric-barbier",
    "commonName": "Rosier 'Alberic Barbier'",
    "latinName": "Rosa 'Albéric Barbier'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-021-rosa-sombreuil",
    "commonName": "Rosier 'Sombreuil'",
    "latinName": "Rosa 'Sombreuil'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-022-rosa-zéphirine-drouhin",
    "commonName": "Rosier 'Zéphirine Drouhin'",
    "latinName": "Rosa 'Zéphirine Drouhin'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-023-rosa-madame-isaac-pereire",
    "commonName": "Rosier 'Madame Isaac Pereire'",
    "latinName": "Rosa 'Madame Isaac Pereire'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-024-rosa-charles-de-mills",
    "commonName": "Rosier 'Charles de Mills'",
    "latinName": "Rosa 'Charles de Mills'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-025-rosa-cardinal-de-richelieu",
    "commonName": "Rosier 'Cardinal de Richelieu'",
    "latinName": "Rosa 'Cardinal de Richelieu'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-026-rosa-jacques-cartier",
    "commonName": "Rosier 'Jacques Cartier'",
    "latinName": "Rosa 'Jacques Cartier'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-027-rosa-comte-de-chambord",
    "commonName": "Rosier 'Comte de Chambord'",
    "latinName": "Rosa 'Comte de Chambord'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-028-rosa-reine-des-violettes",
    "commonName": "Rosier 'Reine des Violettes'",
    "latinName": "Rosa 'Reine des Violettes'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-029-rosa-rose-de-rescht",
    "commonName": "Rosier 'Rose de Rescht'",
    "latinName": "Rosa 'Rose de Rescht'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-030-rosa-ferdinand-pichard",
    "commonName": "Rosier 'Ferdinand Pichard'",
    "latinName": "Rosa 'Ferdinand Pichard'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-031-rosa-paul-s-himalayan-musk",
    "commonName": "Rosier 'Paul's Himalayan Musk'",
    "latinName": "Rosa 'Paul's Himalayan Musk'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-032-rosa-wedding-day",
    "commonName": "Rosier 'Wedding Day'",
    "latinName": "Rosa 'Wedding Day'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-033-rosa-gloire-de-dijon",
    "commonName": "Rosier 'Gloire de Dijon'",
    "latinName": "Rosa 'Gloire de Dijon'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-034-rosa-mme-hardy",
    "commonName": "Rosier 'Mme Hardy'",
    "latinName": "Rosa 'Mme Hardy'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-035-rosa-stanwell-perpetual",
    "commonName": "Rosier 'Stanwell Perpetual'",
    "latinName": "Rosa 'Stanwell Perpetual'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-036-rosa-rugosa",
    "commonName": "Rosier rugueux",
    "latinName": "Rosa rugosa",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-037-rosa-spinosissima",
    "commonName": "Rosier pimprenelle",
    "latinName": "Rosa spinosissima",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-038-rosa-gallica",
    "commonName": "Rosier de France",
    "latinName": "Rosa gallica",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-039-rosa-moschata",
    "commonName": "Rosier musqué",
    "latinName": "Rosa moschata",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-040-rosa-canina",
    "commonName": "Rosier des chiens",
    "latinName": "Rosa canina",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  }
];

const verifiedSheets: Record<string, Pick<LibrarySheet, "summary" | "care" | "sources">> = {
  "interieur-001-monstera-deliciosa": {
    summary: "Plante tropicale grimpante au feuillage découpé. Elle apprécie la chaleur, une lumière vive sans soleil direct brûlant et une humidité ambiante régulière.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser le substrat presque sécher en surface, puis arroser abondamment et laisser s'égoutter. Ne pas laisser le pot tremper dans l'eau.",
      soil: "Substrat pour plantes d'intérieur légèrement acide à neutre, aéré et drainant.",
      hardiness: "Plante tropicale à cultiver à l'intérieur sous climat tempéré ; éviter le froid et les courants d'air.",
    },
    sources: [{ title: "RHS – Swiss cheese plants (Monstera)", url: "https://www.rhs.org.uk/plants/swiss-cheese-plants" }],
  },
  "interieur-002-ficus-elastica": {
    summary: "Arbre tropical persistant cultivé comme plante d'intérieur pour ses grandes feuilles épaisses et brillantes.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Pendant la croissance, arroser modérément. En hiver, réduire les apports et laisser le substrat sécher davantage entre deux arrosages.",
      soil: "Terreau pour plantes d'intérieur, maintenu frais mais bien drainé.",
      hardiness: "Plante frileuse à conserver en intérieur ; éviter les températures basses.",
      pruning: "Taille légère possible pour maîtriser la silhouette ; supprimer les parties mortes ou abîmées.",
    },
    sources: [{ title: "RHS – Ficus elastica", url: "https://www.rhs.org.uk/plants/95720/ficus-elastica/details" }],
  },
  "agrumes-001-citrus-limon": {
    "summary": "Le citronnier commun est un agrume persistant qui réclame beaucoup de lumière et de chaleur pour fleurir et fructifier. En climat girondin, la culture en grand pot facilite sa protection lors des épisodes de gel.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En croissance, arroser abondamment lorsque la surface du substrat commence à sécher, puis laisser égoutter. Ne pas laisser d'eau dans la soucoupe. Réduire en hiver sans dessécher complètement la motte.",
      "soil": "Substrat spécial agrumes ou mélange fertile, léger et très drainant ; pot percé. Éviter les sols lourds et asphyxiants.",
      "hardiness": "Peu rustique : protéger du gel. En pot, hiverner dans un local lumineux, frais mais hors gel, et acclimater progressivement à l'extérieur au printemps.",
      "pruning": "Supprimer le bois mort et les rameaux qui se croisent ; limiter les tailles fortes, de préférence après la récolte."
    },
    "sources": [
      {
        "title": "RHS – Citrus × limon",
        "url": "https://www.rhs.org.uk/plants/91243/citrus-limon-%28f%29/details"
      },
      {
        "title": "UC Master Gardener – Lemon",
        "url": "https://class.ucanr.edu/sites/default/files/2025-04/FactSheet_Citrus_Lemon_2022.03.01.pdf"
      }
    ]
  },
  "aromatiques-007-salvia-rosmarinus": {
    "summary": "Le romarin est un arbuste méditerranéen persistant, très aromatique, qui aime le soleil et les sols pauvres et drainants. Une fois installé, il supporte bien la sécheresse mais redoute les racines constamment humides.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser à la plantation puis modérément le temps de l'enracinement. Ensuite, en pleine terre, n'arroser qu'en sécheresse prolongée ; en pot, laisser sécher le substrat entre les arrosages.",
      "soil": "Sol léger, caillouteux ou sableux, parfaitement drainé, plutôt pauvre et neutre à calcaire. En pot, ajouter une forte part minérale.",
      "hardiness": "Assez rustique en situation abritée et sol drainé, mais les fortes gelées et les sols humides peuvent l'endommager.",
      "pruning": "Tailler légèrement après floraison ou au printemps pour conserver une forme compacte ; ne pas rabattre sévèrement dans le vieux bois."
    },
    "sources": [
      {
        "title": "RHS – Rosemary: grow your own",
        "url": "https://www.rhs.org.uk/herbs/rosemary/grow-your-own"
      },
      {
        "title": "Missouri Botanical Garden – Salvia rosmarinus",
        "url": "https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?kempercode=c690"
      }
    ]
  },
  "rosiers-001-rosa-pierre-de-ronsard": {
    summary: "Rosier grimpant vigoureux pouvant atteindre environ 2,5 m, aux grandes fleurs très doubles crème nuancé de rose. Floraison répétée pendant l'été et jusqu'à l'automne selon les conditions.",
    care: {
      exposure: "plein-soleil",
      watering: "Maintenir le sol frais sans excès, surtout pendant l'installation et les périodes sèches. Arroser au pied plutôt que sur le feuillage.",
      soil: "Sol fertile, riche en matière organique, frais mais bien drainé. Un emplacement contre un mur chaud lui convient.",
      hardiness: "Bonne rusticité indiquée par la RHS ; les valeurs de rusticité publiées sont établies selon les conditions britanniques.",
      pruning: "Rosier grimpant : suivre le groupe de taille 17 de la RHS. Attacher et guider les longues branches sur leur support.",
    },
    sources: [{ title: "RHS – Rosa [Pierre de Ronsard]", url: "https://www.rhs.org.uk/plants/282464/rosa-pierre-de-ronsard/details" }],
  },
  "interieur-003-spathiphyllum-wallisii": {
    summary: "Plante tropicale persistante appréciée pour ses feuilles brillantes et ses inflorescences blanches. Elle préfère une lumière tamisée et un substrat qui reste légèrement humide.",
    care: {
      exposure: "mi-ombre",
      watering: "Pendant la croissance, arroser régulièrement et maintenir le substrat légèrement humide, sans laisser d'eau stagner dans la soucoupe.",
      soil: "Substrat pour plantes d'intérieur, fertile et bien drainé.",
      hardiness: "Plante tropicale à garder en intérieur ; ne supporte pas le gel.",
    },
    sources: [{ title: "RHS – Spathiphyllum wallisii", url: "https://www.rhs.org.uk/plants/17623/spathiphyllum-wallisii/details" }],
  },
  "interieur-008-chlorophytum-comosum": {
    summary: "Plante d'intérieur robuste au feuillage rubané, souvent panaché, qui produit de longues tiges portant de jeunes plantules faciles à multiplier.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface du substrat commence à sécher. Arroser régulièrement en croissance, sans laisser le pot détrempé.",
      soil: "Terreau universel pour plantes d'intérieur, dans un pot percé et bien drainé.",
      hardiness: "À cultiver à l'intérieur sous climat tempéré ; peut être sorti à la belle saison à l'abri du soleil brûlant.",
    },
    sources: [{ title: "RHS – How to grow spider plants", url: "https://www.rhs.org.uk/plants/spider-plants/growing-guide" }],
  },
  "aromatiques-001-ocimum-basilicum": {
    "summary": "Le basilic grand vert est une annuelle frileuse cultivée pour ses feuilles aromatiques. Il pousse rapidement avec chaleur, lumière et une humidité régulière, mais redoute le froid et les sols détrempés.",
    "care": {
      "exposure": "soleil",
      "watering": "Arroser régulièrement au pied dès que la surface du terreau sèche ; ne pas laisser flétrir durablement ni maintenir les racines dans l'eau. Pincer les extrémités et retirer les fleurs pour prolonger la production de feuilles.",
      "soil": "Terre riche, humifère et fraîche mais bien drainée, en pleine terre ou en pot percé.",
      "hardiness": "Très sensible au froid. Planter dehors seulement lorsque les nuits sont durablement douces ; protéger des températures fraîches.",
      "pruning": "Pincer régulièrement au-dessus d'une paire de feuilles et supprimer les hampes florales si l'objectif est la récolte de feuilles."
    },
    "sources": [
      {
        "title": "RHS – Basil: grow your own",
        "url": "https://www.rhs.org.uk/herbs/basil/grow-your-own"
      },
      {
        "title": "University of Minnesota Extension – Growing basil",
        "url": "https://extension.umn.edu/vegetables/growing-basil"
      }
    ]
  },
  "aromatiques-004-thymus-vulgaris": {
    "summary": "Le thym commun est un sous-arbrisseau méditerranéen persistant, adapté aux sols pauvres, secs et très drainants. Il demande du soleil et supporte mal l'humidité stagnante, surtout en hiver.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Après installation, arroser peu en pleine terre ; laisser sécher le sol entre deux apports. En pot, arroser lorsque le substrat est sec en profondeur et réduire nettement en hiver.",
      "soil": "Sol léger, caillouteux ou sableux, pauvre à modérément fertile et parfaitement drainé. Éviter les terres lourdes humides.",
      "hardiness": "Rustique en sol drainé, mais peut dépérir dans une terre froide et détrempée en hiver.",
      "pruning": "Après la floraison ou au printemps, raccourcir légèrement les pousses vertes pour garder une touffe compacte. Ne pas couper dans le vieux bois dépourvu de feuilles."
    },
    "sources": [
      {
        "title": "RHS – Thyme: grow your own",
        "url": "https://www.rhs.org.uk/herbs/thyme/grow-your-own"
      },
      {
        "title": "Missouri Botanical Garden – Thymus vulgaris",
        "url": "https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?kempercode=c570"
      }
    ]
  },
  "rosiers-002-rosa-graham-thomas": {
    summary: "Rosier anglais vigoureux aux fleurs doubles jaune pur, légèrement parfumées, qui se renouvellent de l'été jusqu'à l'automne dans de bonnes conditions.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser au pied pendant l'installation et les périodes sèches, en maintenant le sol frais sans le détremper.",
      soil: "Sol fertile, frais et bien drainé. La RHS indique une tolérance à plusieurs types de sols, dont l'argile, sous réserve d'un drainage correct.",
      hardiness: "Rosier de jardin adapté aux conditions tempérées ; éviter les sols gorgés d'eau.",
      pruning: "Pour un rosier arbustif remontant, tailler en fin d'hiver en supprimant le bois mort et en raccourcissant les tiges selon la forme souhaitée.",
    },
    sources: [{ title: "RHS – Rosa 'Graham Thomas' ('Ausmas')", url: "https://www.rhs.org.uk/plants/90507/rosa-graham-thomas-ausmas-s/details" }],
  },
  "interieur-004-epipremnum-aureum": {
    summary: "Plante tropicale grimpante ou retombante, aux feuilles en cœur souvent panachées de jaune. Facile à cultiver en intérieur ; sa sève et ses feuilles peuvent être nocives si elles sont ingérées, tenir hors de portée des animaux et jeunes enfants.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher les premiers centimètres du substrat avant d'arroser. Vérifier avec le doigt et ne jamais laisser le pot tremper dans l'eau.",
      soil: "Substrat pour plantes d'intérieur aéré, légèrement acide et drainant ; pot percé indispensable.",
      hardiness: "Plante tropicale à conserver au chaud en intérieur ; éviter les courants d'air froids et le soleil direct brûlant.",
      pruning: "Raccourcir les tiges juste au-dessus d'un nœud si elles deviennent trop longues ; porter des gants lors de la taille.",
    },
    sources: [{ title: "RHS – How to grow epipremnum", url: "https://www.rhs.org.uk/plants/epipremnum/growing-guide" }],
  },
  "interieur-006-zamioculcas-zamiifolia": {
    summary: "Plante tropicale à croissance lente, reconnaissable à ses tiges dressées et ses feuilles épaisses et brillantes. Ses rhizomes stockent l'eau ; plante à tenir hors de portée des animaux et des enfants car elle est nocive si elle est ingérée.",
    care: {
      exposure: "ombre",
      watering: "Laisser le substrat sécher complètement entre deux arrosages. Réduire nettement les apports en hiver et vider systématiquement la soucoupe.",
      soil: "Mélange pour plantes d'intérieur très drainant, dans un pot percé ; éviter les substrats qui restent longtemps humides.",
      hardiness: "Plante tropicale à cultiver en intérieur sous climat tempéré ; ne supporte pas le gel.",
      pruning: "Pas de taille de formation nécessaire ; retirer les feuilles ou tiges fanées à leur base.",
    },
    sources: [
      { title: "RHS – Zamioculcas zamiifolia", url: "https://www.rhs.org.uk/plants/19185/zamioculcas-zamiifolia/details" },
      { title: "University of Florida IFAS – ZZ Plant", url: "https://ask.ifas.ufl.edu/publication/EP480/" },
    ],
  },
  "aromatiques-010-mentha-spicata": {
    "summary": "La menthe verte est une vivace aromatique vigoureuse qui apprécie les sols frais et riches. Elle s'étend rapidement par rhizomes et stolons ; la culture en pot permet de limiter son expansion.",
    "care": {
      "exposure": "mi-ombre",
      "watering": "Maintenir le sol frais, surtout en été et en pot ; arroser dès que la surface sèche. Ne pas laisser la motte se dessécher complètement.",
      "soil": "Sol riche, humifère et frais, retenant l'humidité tout en restant drainé. Un pot large permet de contenir les rhizomes.",
      "hardiness": "Vivace rustique qui disparaît parfois en hiver puis repart de souche au printemps. Protéger les pots des gels intenses.",
      "pruning": "Récolter et pincer régulièrement les tiges pour stimuler de nouvelles pousses ; rabattre après floraison ou en fin de saison si la touffe devient désordonnée."
    },
    "sources": [
      {
        "title": "RHS – Mint: grow your own",
        "url": "https://www.rhs.org.uk/herbs/mint/grow-your-own"
      },
      {
        "title": "University of Minnesota Extension – Growing mint",
        "url": "https://extension.umn.edu/vegetables/growing-mint"
      }
    ]
  },
  "aromatiques-023-origanum-vulgare": {
    summary: "Plante aromatique vivace, appréciée pour ses feuilles parfumées et ses fleurs estivales attractives pour les pollinisateurs. Elle préfère les emplacements ensoleillés et les sols drainants.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser à la plantation puis pendant les périodes sèches prolongées. Une fois installé, l'origan supporte des périodes plus sèches ; éviter les excès d'eau en hiver.",
      soil: "Sol bien drainé, même relativement pauvre. En sol argileux lourd, améliorer fortement le drainage ou privilégier une culture en pot.",
      hardiness: "Vivace rustique dans de nombreuses régions tempérées ; protéger surtout les racines de l'humidité stagnante hivernale.",
      pruning: "Récolter les jeunes tiges pendant la croissance. Couper les anciennes tiges florales au début du printemps.",
    },
    sources: [
      { title: "RHS – How to grow oregano", url: "https://www.rhs.org.uk/herbs/oregano/grow-your-own" },
      { title: "RHS – Origanum vulgare", url: "https://www.rhs.org.uk/plants/11923/origanum-vulgare/details" },
    ],
  },
  "rosiers-003-rosa-iceberg": {
    summary: "Rosier buissonnant florifère aux bouquets de fleurs blanches doubles, légèrement parfumées, qui se renouvellent en été et en automne. La RHS indique qu'il peut pousser dans des sols argileux si le drainage est adapté.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser au pied lors de la plantation et pendant les périodes sèches, surtout les premières années. Maintenir une fraîcheur régulière sans engorgement.",
      soil: "Sol frais mais bien drainé ; tolère les sols argileux selon la RHS. En terre lourde, éviter les zones où l'eau stagne en hiver.",
      hardiness: "Rosier de jardin adapté aux conditions tempérées ; surveiller l'humidité hivernale en sol compact.",
      pruning: "En fin d'hiver, supprimer le bois mort et les branches faibles, puis équilibrer la ramure pour conserver un port buissonnant.",
    },
    sources: [{ title: "RHS – Rosa 'Iceberg'", url: "https://www.rhs.org.uk/plants/15973/rosa-iceberg/details" }],
  },

  "interieur-005-philodendron-hederaceum": {
    summary: "Plante tropicale grimpante ou retombante, cultivée pour ses feuilles en forme de cœur. Ses tiges peuvent être guidées sur un support ou laissées retomber.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque les premiers centimètres du terreau commencent à sécher. Réduire les apports en hiver et ne pas laisser d'eau dans la soucoupe.",
      soil: "Terreau pour plantes d'intérieur aéré et bien drainé, dans un pot percé.",
      hardiness: "Plante tropicale à garder en intérieur ; maintenir une température douce et éviter les courants d'air froids.",
      pruning: "Pincer ou raccourcir les tiges trop longues au-dessus d'un nœud pour favoriser une plante plus dense.",
    },
    sources: [{ title: "RHS – How to grow philodendrons", url: "https://www.rhs.org.uk/plants/philodendron/growing-guide" }],
  },
  "interieur-007-dracaena-trifasciata": {
    summary: "Plante succulente persistante aux feuilles dressées, épaisses et graphiques. Elle stocke l'eau dans ses feuilles et tolère des conditions lumineuses variées.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher complètement le substrat avant d'arroser. En hiver, espacer fortement les arrosages ; l'excès d'eau favorise la pourriture.",
      soil: "Substrat pour cactus ou succulentes, très drainant, dans un pot percé.",
      hardiness: "Plante frileuse : cultiver en intérieur et rentrer avant toute période froide si elle a été sortie en été.",
      pruning: "Retirer à la base les feuilles abîmées ou desséchées avec un outil propre.",
    },
    sources: [{ title: "RHS – How to grow sansevierias", url: "https://www.rhs.org.uk/plants/sansevieria/growing-guide" }],
  },
  "interieur-009-pilea-peperomioides": {
    summary: "Petite plante d'intérieur reconnaissable à ses feuilles rondes portées par de longs pétioles. Elle apprécie une lumière vive indirecte et un substrat qui ne reste pas détrempé.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque les premiers centimètres du terreau sont secs. Vider la soucoupe et éviter les arrosages trop fréquents.",
      soil: "Terreau pour plantes d'intérieur léger et drainant ; choisir un pot juste un peu plus grand que la motte.",
      hardiness: "À garder dans une pièce tempérée, à l'abri des courants d'air froids et des températures basses.",
      pruning: "Retirer les feuilles jaunies. Les rejets peuvent être séparés lorsqu'ils sont suffisamment développés et enracinés.",
    },
    sources: [
      { title: "RHS – Pilea", url: "https://www.rhs.org.uk/plants/pilea" },
      { title: "RHS – How to grow pilea", url: "https://www.rhs.org.uk/plants/pilea/how-to-grow-pilea" },
    ],
  },
  "agrumes-002-citrus-meyeri": {
    "summary": "Le citronnier Meyer est un agrume compact, issu d'une hybridation, dont les fruits sont généralement plus ronds, à peau fine et moins acides que ceux du citronnier classique. Il se prête bien à la culture en pot, mais reste sensible au gel.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser à fond lorsque la surface du substrat a commencé à sécher, puis laisser égoutter. Pendant l'hiver, espacer les arrosages en fonction de la fraîcheur et de la lumière disponibles.",
      "soil": "Mélange pour agrumes, fertile mais drainant, dans un pot percé. Ne pas laisser les racines dans une soucoupe pleine.",
      "hardiness": "Plus tolérant au frais que certains citrons, mais pas à considérer comme rustique : protéger du gel et hiverner en local lumineux hors gel.",
      "pruning": "Éclaircir légèrement pour aérer la ramure et maîtriser le volume ; supprimer les rejets du porte-greffe."
    },
    "sources": [
      {
        "title": "RHS – Citrus × meyeri",
        "url": "https://www.rhs.org.uk/plants/112976/citrus-%C3%97-meyeri/details"
      },
      {
        "title": "North Carolina Extension – Meyer lemon",
        "url": "https://plants.ces.ncsu.edu/plants/citrus-x-limon-meyer/"
      }
    ]
  },
  "agrumes-006-citrus-australasica": {
    "summary": "Le citron caviar est un agrume australien épineux dont les fruits allongés renferment une pulpe en petites vésicules. Il se cultive au soleil, dans un emplacement chaud et abrité, et demande une protection hivernale en pot.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Garder le substrat légèrement humide en période de croissance ; arroser lorsque la surface sèche, puis laisser égoutter. Éviter les alternances de sécheresse sévère et d'excès d'eau.",
      "soil": "Substrat pour agrumes fertile, légèrement acide et drainant, en pot percé. Éviter les sols calcaires et asphyxiants.",
      "hardiness": "Plus sensible au froid que les agrumes les plus tolérants. En climat frais, cultiver en pot et hiverner dans un local lumineux hors gel.",
      "pruning": "Tailler légèrement après la récolte pour contenir les rameaux et retirer le bois mort ; attention aux épines."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "Australian Native Plants Society – Citrus australasica",
        "url": "https://anpsa.org.au/plant_profiles/citrus-australasica/"
      }
    ]
  },
  "agrumes-008-citrus-junos": {
    "summary": "Le yuzu est un agrume asiatique apprécié pour son zeste et son jus aromatiques. Il est nettement plus tolérant au froid que la plupart des agrumes, mais les jeunes sujets et les plantes en pot restent à protéger.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Après plantation, maintenir une humidité régulière pendant l'installation. En pot, arroser lorsque la surface sèche, puis laisser l'excédent s'écouler ; éviter l'eau stagnante.",
      "soil": "Sol profond, fertile et bien drainé, légèrement acide à neutre. En pot, utiliser un substrat pour agrumes et un contenant percé.",
      "hardiness": "Parmi les agrumes les plus résistants au froid, mais la tolérance dépend du sujet, du porte-greffe et de la durée du gel. Protéger les pots et les jeunes plants lors des fortes gelées.",
      "pruning": "Taille légère après récolte ou en fin d'hiver : retirer le bois mort et les branches qui se croisent, sans rabattre fortement."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "NC State Extension – Citrus junos",
        "url": "https://plants.ces.ncsu.edu/plants/citrus-junos/"
      }
    ]
  },
  "aromatiques-005-thymus-citriodorus": {
    "summary": "Le thym citron est un petit sous-arbrisseau aromatique au feuillage parfumé au citron. Il préfère le plein soleil et un sol drainé ; certaines formes panachées apprécient une protection contre les conditions hivernales très humides.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser modérément après plantation puis laisser sécher la terre entre deux arrosages. En pot, ne jamais laisser d'eau dans la soucoupe.",
      "soil": "Sol léger, caillouteux ou sableux, très bien drainé. Éviter les terres lourdes et les apports d'engrais trop riches.",
      "hardiness": "Généralement rustique en sol drainé ; la tenue hivernale peut être moins bonne en sol humide et pour certaines formes panachées.",
      "pruning": "Pincer ou tailler légèrement après floraison pour maintenir une forme dense, sans rabattre dans le vieux bois."
    },
    "sources": [
      {
        "title": "RHS – Thyme: grow your own",
        "url": "https://www.rhs.org.uk/herbs/thyme/grow-your-own"
      },
      {
        "title": "Kew – Thymus × citriodorus",
        "url": "https://powo.science.kew.org/results?q=Thymus%20citriodorus"
      }
    ]
  },
  "aromatiques-008-salvia-officinalis": {
    "summary": "La sauge officinale est un sous-arbrisseau persistant au feuillage gris-vert et aromatique. Elle prospère au soleil dans un sol drainant et peut dépérir si ses racines restent humides en hiver.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser après plantation puis modérément ; laisser sécher la terre entre les arrosages. En pot, éviter toute eau stagnante.",
      "soil": "Sol léger, bien drainé, plutôt pauvre à modérément fertile ; tolère les sols calcaires. Éviter l'argile compacte et humide.",
      "hardiness": "Rustique dans un sol drainé et une exposition abritée ; l'humidité hivernale est souvent plus problématique que le froid.",
      "pruning": "Tailler légèrement au printemps pour stimuler de nouvelles pousses et retirer les tiges âgées ; éviter les coupes profondes dans le vieux bois."
    },
    "sources": [
      {
        "title": "RHS – Sage: grow your own",
        "url": "https://www.rhs.org.uk/herbs/sage/grow-your-own"
      },
      {
        "title": "Missouri Botanical Garden – Salvia officinalis",
        "url": "https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?kempercode=c700"
      }
    ]
  },
  "rosiers-004-rosa-queen-elizabeth": {
    summary: "Grand rosier floribunda au port dressé et vigoureux, pouvant atteindre environ 2,2 m. Il produit des bouquets de grandes fleurs doubles rose clair, parfumées, de l'été au début de l'automne.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser au pied pendant l'installation et les périodes sèches, en maintenant le sol frais sans le détremper.",
      soil: "Sol fertile, frais mais bien drainé. La RHS indique une tolérance aux sols crayeux, argileux ou sableux.",
      hardiness: "La RHS le classe H6 dans les conditions britanniques ; adapter la protection aux conditions locales et à la culture en pot ou en pleine terre.",
      pruning: "En fin d'hiver, supprimer le bois mort et les branches faibles, puis raccourcir les pousses pour équilibrer la forme buissonnante.",
    },
    sources: [{ title: "RHS – Rosa 'Queen Elizabeth'", url: "https://www.rhs.org.uk/plants/89616/rosa-queen-elizabeth/details" }],
  },
  "rosiers-005-rosa-the-fairy": {
    summary: "Rosier couvre-sol compact et étalé, d'environ 60 cm de haut, portant de nombreux petits bouquets de fleurs doubles rose clair. Sa floraison se renouvelle de l'été à l'automne.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser au pied après plantation et pendant les périodes sèches, surtout les premières années. Éviter de maintenir le sol détrempé.",
      soil: "Sol frais mais bien drainé. La RHS indique une tolérance aux sols argileux, limoneux, sableux ou crayeux si le drainage est adapté.",
      hardiness: "Rosier de jardin adapté aux conditions tempérées ; éviter les emplacements où l'eau stagne en hiver.",
      pruning: "En fin d'hiver, supprimer le bois mort et éclaircir légèrement. Une taille légère permet de conserver un port compact.",
    },
    sources: [{ title: "RHS – Rosa 'Fairy Rose' (The Fairy)", url: "https://www.rhs.org.uk/plants/127388/rosa-fairy-rose/details" }],
  },

  "interieur-010-goeppertia-orbifolia": {
    summary: "Plante tropicale au large feuillage rond argenté et vert. Elle apprécie une lumière indirecte, une atmosphère humide et un substrat qui reste légèrement frais sans être détrempé.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface commence à sécher, avec une eau peu calcaire si possible. Maintenir une humidité régulière sans laisser d'eau dans la soucoupe.",
      soil: "Substrat riche en matière organique, aéré et drainant, adapté aux plantes tropicales.",
      hardiness: "Plante tropicale à conserver en intérieur chaud, loin des courants d'air et des températures basses.",
      pruning: "Retirer les feuilles sèches ou abîmées à leur base avec un outil propre.",
    },
    sources: [{ title: "RHS – Goeppertia orbifolia", url: "https://www.rhs.org.uk/plants/343164/goeppertia-orbifolia/details" }],
  },
  "interieur-011-maranta-leuconeura": {
    summary: "Plante tropicale rampante aux feuilles décoratives marquées de nervures contrastées. Ses feuilles se replient souvent le soir, d'où son surnom de plante prieuse.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le terreau légèrement humide pendant la croissance, sans excès d'eau. Réduire les apports en hiver et éviter le dessèchement complet prolongé.",
      soil: "Mélange pour plantes d'intérieur riche en matière organique et bien drainé.",
      hardiness: "Plante tropicale frileuse à cultiver en intérieur, avec une bonne humidité ambiante.",
      pruning: "Supprimer les feuilles fanées ou abîmées au ras de leur tige.",
    },
    sources: [{ title: "RHS – Maranta leuconeura", url: "https://www.rhs.org.uk/plants/10833/maranta-leuconeura/details" }],
  },
  "interieur-012-alocasia-zebrina": {
    summary: "Alocasia tropicale remarquable par ses longs pétioles zébrés et ses grandes feuilles en forme de flèche. Elle demande chaleur, lumière indirecte et un arrosage soigneusement maîtrisé.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Garder le substrat légèrement humide en période de croissance, sans le saturer. Réduire l'arrosage lorsque la croissance ralentit et ne pas laisser d'eau stagner.",
      soil: "Substrat riche mais très aéré et drainant, dans un pot percé.",
      hardiness: "Très sensible au froid ; maintenir au chaud et éviter les courants d'air.",
      pruning: "Retirer les feuilles jaunies à leur base. Une période de repos ou une perte de feuilles peut survenir en conditions moins favorables.",
    },
    sources: [{ title: "RHS – Alocasia zebrina", url: "https://www.rhs.org.uk/plants/1151/alocasia-zebrina/details" }],
  },
  "interieur-013-alocasia-macrorrhizos": {
    summary: "Grande plante tropicale à feuilles spectaculaires en forme de bouclier. En intérieur, elle nécessite beaucoup de lumière indirecte, de la chaleur et un substrat riche restant frais.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser régulièrement pendant la croissance pour maintenir le substrat frais, mais laisser s'écouler l'excédent. Réduire les apports en période de repos.",
      soil: "Substrat fertile, humifère et drainant, dans un contenant percé.",
      hardiness: "Plante tropicale non adaptée au gel ; culture en intérieur ou hivernage protégé selon le climat.",
      pruning: "Couper les feuilles fanées ou endommagées à la base de leur pétiole.",
    },
    sources: [{ title: "RHS – Alocasia macrorrhizos", url: "https://www.rhs.org.uk/plants/888/alocasia-macrorrhizos/details" }],
  },
  "agrumes-003-citrus-limon-eureka": {
    "summary": "Le citronnier Eureka est une variété de citron à fructification souvent étalée, pouvant fleurir et porter des fruits sur une longue période en conditions favorables. Il demande une exposition ensoleillée et une protection hivernale fiable.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En pot, arroser lorsque les premiers centimètres du substrat sèchent ; augmenter la surveillance en période chaude et de fructification. Laisser égoutter et diminuer les apports en hiver.",
      "soil": "Substrat spécial agrumes, riche et drainant, avec un pot percé. Éviter les terres compactes et les excès d'eau.",
      "hardiness": "Sensible au froid : cultiver en pot dans les régions sujettes au gel et abriter avant les températures négatives.",
      "pruning": "Éliminer le bois mort et les branches mal placées après la principale récolte ; éviter de supprimer inutilement les rameaux porteurs."
    },
    "sources": [
      {
        "title": "UC Master Gardener – Lemon (variétés Eureka et Lisbon)",
        "url": "https://class.ucanr.edu/sites/default/files/2025-04/FactSheet_Citrus_Lemon_2022.03.01.pdf"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-004-citrus-limon-lisbon": {
    "summary": "Le citronnier Lisbon est une variété vigoureuse, généralement plus épineuse que Eureka, adaptée aux situations chaudes et ensoleillées. Il produit une récolte principale plutôt concentrée et doit être protégé des fortes gelées.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser en profondeur lorsque la surface du substrat sèche, davantage pendant la croissance et la formation des fruits. Vider la soucoupe et espacer les apports en hiver.",
      "soil": "Substrat pour agrumes ou terre légère, fertile et bien drainée ; culture en pot recommandée si le jardin est exposé au gel.",
      "hardiness": "Sensible aux gelées : installer à l'abri des vents froids et hiverner en local lumineux hors gel en climat frais.",
      "pruning": "Porter des gants en raison des épines ; supprimer le bois mort et les branches qui se croisent sans rabattre fortement l'arbre."
    },
    "sources": [
      {
        "title": "UC Master Gardener – Lemon (variétés Eureka et Lisbon)",
        "url": "https://class.ucanr.edu/sites/default/files/2025-04/FactSheet_Citrus_Lemon_2022.03.01.pdf"
      },
      {
        "title": "UC ANR – Lisbon lemon",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-007-citrus-hystrix": {
    "summary": "Le combava, ou kaffir lime, est un agrume tropical cultivé pour ses feuilles très parfumées et ses fruits à écorce bosselée. Il réclame chaleur, lumière et une protection stricte contre le froid.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement en croissance lorsque la surface du substrat sèche, sans laisser d'eau dans la soucoupe. Réduire les apports en hiver, surtout en local frais.",
      "soil": "Substrat spécial agrumes, fertile et très drainant, dans un pot percé ; éviter le compactage et l'eau stagnante.",
      "hardiness": "Très frileux : rentrer avant les nuits froides et maintenir en situation lumineuse et hors gel. Éviter les courants d'air froids.",
      "pruning": "Supprimer les rameaux morts et équilibrer légèrement la ramure au printemps ; porter des gants en raison des épines."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "Purdue University – Kaffir lime",
        "url": "https://hort.purdue.edu/newcrop/morton/kaffir_lime.html"
      }
    ]
  },
  "aromatiques-002-ocimum-basilicum-purpurascens": {
    "summary": "Le basilic pourpre est une forme de basilic doux au feuillage teinté de violet. Ses besoins sont proches du basilic commun : chaleur, soleil, sol fertile et arrosages réguliers sans excès.",
    "care": {
      "exposure": "soleil",
      "watering": "Garder le substrat frais pendant la croissance ; arroser au pied lorsque la surface commence à sécher. Éviter les excès d'eau et le mouillage répété du feuillage.",
      "soil": "Substrat riche et drainant, en pot percé ou en pleine terre réchauffée.",
      "hardiness": "Plante annuelle très frileuse ; installer après les dernières gelées et protéger des nuits fraîches.",
      "pruning": "Pincer les tiges pour favoriser la ramification et retirer les fleurs si l'on souhaite privilégier le feuillage."
    },
    "sources": [
      {
        "title": "RHS – Basil: grow your own",
        "url": "https://www.rhs.org.uk/herbs/basil/grow-your-own"
      },
      {
        "title": "University of Minnesota Extension – Growing basil",
        "url": "https://extension.umn.edu/vegetables/growing-basil"
      }
    ]
  },
  "aromatiques-003-ocimum-africanum": {
    "summary": "Le basilic citron est un basilic aromatique dont les feuilles dégagent une note citronnée. Comme les autres basilics, il demande chaleur et lumière et se cultive généralement comme une annuelle dans les régions tempérées.",
    "care": {
      "exposure": "soleil",
      "watering": "Arroser régulièrement pour garder une légère fraîcheur, sans détremper le substrat. En pot, vérifier plus souvent en période chaude et vider la soucoupe.",
      "soil": "Terre légère, fertile et bien drainée ; un pot percé convient très bien.",
      "hardiness": "Très sensible au froid et au gel. Cultiver à l'extérieur pendant la saison chaude ou en pot à rentrer à l'abri.",
      "pruning": "Pincer les jeunes pousses pour densifier la plante et retirer les fleurs lorsque l'on recherche surtout les feuilles."
    },
    "sources": [
      {
        "title": "RHS – Basil: grow your own",
        "url": "https://www.rhs.org.uk/herbs/basil/grow-your-own"
      },
      {
        "title": "Kew – Ocimum × africanum",
        "url": "https://powo.science.kew.org/results?q=Ocimum%20africanum"
      }
    ]
  },
  "aromatiques-011-mentha-piperita": {
    summary: "Menthe vivace très aromatique, issue d'un hybride, utilisée en cuisine et en infusion. Ses rhizomes s'étendent rapidement ; la culture en pot permet de limiter son expansion.",
    care: {
      exposure: "mi-ombre",
      watering: "Maintenir le sol frais, surtout en pot et pendant les périodes chaudes. Arroser lorsque la surface commence à sécher.",
      soil: "Sol riche, humifère et frais. En pot, utiliser un terreau fertile dans un contenant percé.",
      hardiness: "Vivace rustique ; les tiges peuvent disparaître en hiver puis repartir depuis les rhizomes.",
      pruning: "Récolter régulièrement les tiges et rabattre après floraison ou lorsque la touffe devient trop dense.",
    },
    sources: [{ title: "RHS – How to grow mint", url: "https://www.rhs.org.uk/herbs/mint/grow-your-own" }],
  },

  "interieur-014-anthurium-andraeanum": {
    summary: "Plante tropicale cultivée pour ses spathes colorées et son feuillage persistant. Elle demande une lumière vive indirecte, de la chaleur et un substrat aéré.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface du substrat commence à sécher. Réduire les apports en hiver et ne jamais laisser d'eau stagner dans la soucoupe.",
      soil: "Mélange léger, humifère et très drainant, adapté aux plantes épiphytes ; pot percé indispensable.",
      hardiness: "Plante tropicale non rustique ; protéger du froid et maintenir une température intérieure douce.",
      pruning: "Retirer les fleurs fanées et les feuilles jaunies à leur base avec un outil propre.",
    },
    sources: [{ title: "RHS – Anthurium growing guide", url: "https://www.rhs.org.uk/plants/anthurium/growing-guide" }],
  },
  "interieur-015-phalaenopsis": {
    summary: "Orchidée épiphyte largement cultivée en intérieur. Ses racines ont besoin d'air et d'un substrat spécifique, tandis que ses feuilles préfèrent une lumière vive sans soleil brûlant.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque les racines deviennent gris argenté et que le substrat a presque séché ; égoutter complètement et éviter l'eau au cœur des feuilles.",
      soil: "Écorces de pin calibrées ou substrat spécial orchidées épiphytes, dans un pot bien drainé.",
      hardiness: "Non rustique ; culture en intérieur tempéré, à l'abri des courants d'air froids.",
      pruning: "Après floraison, couper la hampe sèche à sa base ; une hampe encore verte peut parfois refleurir.",
    },
    sources: [{ title: "RHS – Moth orchids: growing guide", url: "https://www.rhs.org.uk/plants/phalaenopsis/growing-guide" }],
  },
  "interieur-016-schlumbergera": {
    summary: "Cactus épiphyte forestier qui fleurit généralement en automne ou en hiver. Contrairement aux cactus désertiques, il apprécie un substrat humifère et des arrosages suivis pendant sa croissance.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le mélange légèrement humide pendant la croissance et la floraison, sans détremper ; espacer les arrosages après floraison.",
      soil: "Substrat pour cactus épiphytes, riche en matière organique mais drainant.",
      hardiness: "Non rustique ; protéger du gel et éviter les fortes chaleurs prolongées.",
      pruning: "Pincer ou détacher quelques segments après floraison pour favoriser une ramification compacte.",
    },
    sources: [{ title: "RHS – Christmas cactus growing guide", url: "https://www.rhs.org.uk/plants/schlumbergera/growing-guide" }],
  },
  "interieur-017-hatiora-gaertneri": {
    summary: "Cactus épiphyte de forêt humide, souvent appelé cactus de Pâques pour sa floraison printanière. Il préfère une lumière filtrée et un substrat aéré qui ne sèche pas complètement en période de croissance.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface commence à sécher, puis laisser égoutter ; réduire les apports pendant le repos après floraison.",
      soil: "Mélange pour cactus épiphytes, humifère et drainant, en pot percé.",
      hardiness: "Peu rustique ; cultiver hors gel et éviter les températures très basses.",
      pruning: "Supprimer les segments abîmés et raccourcir légèrement après floraison si nécessaire.",
    },
    sources: [{ title: "RHS – Hatiora gaertneri plant profile", url: "https://www.rhs.org.uk/plants/hatiora" }],
  },
  "interieur-018-crassula-ovata": {
    summary: "Plante succulente arbustive aux feuilles charnues, adaptée à une pièce très lumineuse. Elle stocke l'eau dans ses feuilles et redoute surtout les excès d'arrosage.",
    care: {
      exposure: "soleil",
      watering: "Laisser sécher presque entièrement le substrat entre deux arrosages ; arroser moins souvent en hiver.",
      soil: "Terreau pour plantes grasses et cactus, très drainant, avec un pot percé.",
      hardiness: "Gélive ; possible sortie estivale progressive, puis rentrée avant les nuits froides.",
      pruning: "Tailler au printemps pour équilibrer la silhouette ; laisser sécher les plaies avant un arrosage important.",
    },
    sources: [{ title: "RHS – Crassula ovata plant profile", url: "https://www.rhs.org.uk/plants/crassula-ovata" }],
  },
  "interieur-019-aloe-vera": {
    summary: "Succulente en rosette dont les feuilles épaisses retiennent l'eau. Elle demande beaucoup de lumière et un substrat minéral drainant, avec des arrosages espacés.",
    care: {
      exposure: "soleil",
      watering: "Laisser sécher complètement le substrat avant d'arroser ; réduire fortement les apports en hiver et ne pas remplir le cœur de la rosette.",
      soil: "Mélange pour cactus et succulentes, enrichi en éléments minéraux drainants.",
      hardiness: "Non rustique ; protéger du gel et rentrer la plante avant les températures froides.",
      pruning: "Retirer les feuilles sèches à la base ; prélever les rejets lorsqu'ils sont suffisamment développés.",
    },
    sources: [{ title: "RHS – Aloe vera plant profile", url: "https://www.rhs.org.uk/plants/aloe-vera" }],
  },
  "interieur-020-haworthiopsis-attenuata": {
    summary: "Petite succulente en rosette reconnaissable à ses bandes blanches en relief. Elle tolère une lumière vive mais préfère être protégée du soleil brûlant derrière une vitre.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher le substrat entre les arrosages ; apporter très peu d'eau en hiver.",
      soil: "Substrat minéral pour cactus et succulentes, très drainant, dans un petit pot percé.",
      hardiness: "Gélive ; conserver en intérieur lumineux et à l'abri du gel.",
      pruning: "Retirer les feuilles desséchées et séparer les rejets au printemps ou en période de croissance.",
    },
    sources: [{ title: "RHS – Haworthiopsis attenuata plant profile", url: "https://www.rhs.org.uk/plants/haworthiopsis-attenuata" }],
  },
  "interieur-021-echeveria-elegans": {
    summary: "Succulente formant une rosette compacte de feuilles pâles. Une lumière très abondante aide à conserver une forme régulière et un port dense.",
    care: {
      exposure: "soleil",
      watering: "Arroser à fond puis laisser sécher complètement le substrat ; éviter de mouiller durablement le cœur de la rosette.",
      soil: "Substrat pour cactus et succulentes, très drainant et plutôt minéral.",
      hardiness: "Résistance au froid limitée ; protéger du gel et hiverner au sec dans un endroit lumineux.",
      pruning: "Retirer les feuilles basses sèches et supprimer les hampes florales fanées.",
    },
    sources: [{ title: "RHS – Echeveria elegans plant profile", url: "https://www.rhs.org.uk/plants/echeveria-elegans" }],
  },
  "interieur-022-ficus-lyrata": {
    summary: "Arbre tropical apprécié pour ses grandes feuilles coriaces en forme de violon. Il se développe mieux dans une pièce lumineuse, stable et sans déplacements fréquents.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque les premiers centimètres du substrat ont séché ; vider la soucoupe et adapter la fréquence à la saison.",
      soil: "Terreau pour plantes vertes enrichi d'éléments drainants, dans un contenant percé.",
      hardiness: "Plante tropicale non rustique ; éviter les températures basses et les courants d'air froids.",
      pruning: "Supprimer les feuilles abîmées ; étêter au printemps si l'on souhaite contrôler la hauteur, avec protection contre le latex.",
    },
    sources: [{ title: "RHS – Ficus lyrata plant profile", url: "https://www.rhs.org.uk/plants/ficus-lyrata" }],
  },
  "interieur-023-ficus-benjamina": {
    summary: "Petit arbre persistant tropical aux rameaux souples et au feuillage fin. Il apprécie une lumière abondante et une place stable, car les changements brusques peuvent provoquer la chute des feuilles.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface du terreau sèche légèrement ; maintenir une humidité régulière sans excès d'eau.",
      soil: "Terreau pour plantes vertes, fertile et drainant, dans un pot percé.",
      hardiness: "Non rustique ; maintenir en intérieur lumineux et à température régulière.",
      pruning: "Tailler au printemps pour équilibrer la ramure ; le latex peut être irritant, porter des gants.",
    },
    sources: [{ title: "RHS – Weeping fig growing guide", url: "https://www.rhs.org.uk/plants/ficus/benjamina/growing-guide" }],
  },

  "interieur-024-dracaena-reflexa-var-angustifolia": {
    summary: "Dragonnier de Madagascar à port dressé et feuilles étroites bordées de rouge. Cette plante tropicale apprécie une pièce chaude et une lumière vive indirecte ; elle est toxique pour les animaux domestiques.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher les premiers centimètres du substrat avant d'arroser. Éviter l'eau stagnante et réduire les apports en hiver ; l'eau de pluie ou filtrée limite les pointes brunes liées au fluor.",
      soil: "Substrat pour plantes vertes légèrement acide, léger et drainant, dans un pot percé.",
      hardiness: "Tropicale et non rustique ; maintenir au chaud, à l'abri des courants d'air froids.",
      pruning: "Rabattre les tiges trop longues au printemps ; la plante peut émettre de nouvelles pousses sous la coupe.",
    },
    sources: [{ title: "RHS – How to grow dracaena", url: "https://www.rhs.org.uk/plants/dracaena/how-to-grow-dracaena" }],
  },
  "interieur-025-dracaena-fragrans": {
    summary: "Dragonnier tropical à tiges en canne et longues feuilles brillantes. Il supporte les conditions d'intérieur si la température reste douce et la lumière suffisante, sans soleil brûlant.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser modérément pendant la croissance lorsque la surface du terreau a séché ; espacer nettement en hiver et vider la soucoupe.",
      soil: "Terreau pour plantes vertes fertile et drainant, dans un contenant percé.",
      hardiness: "Non rustique ; garder en intérieur chaud et éviter les températures froides.",
      pruning: "La taille n'est pas indispensable ; raccourcir au printemps les tiges faibles ou trop hautes pour stimuler de nouvelles pousses.",
    },
    sources: [{ title: "RHS – Dracaena fragrans plant profile", url: "https://www.rhs.org.uk/plants/6093/dracaena-fragrans/details" }],
  },
  "interieur-026-howea-forsteriana": {
    summary: "Palmier kentia à croissance lente, apprécié pour ses longues palmes arquées. Il tolère une lumière modérée et une atmosphère intérieure plus sèche que de nombreux palmiers tropicaux.",
    care: {
      exposure: "mi-ombre",
      watering: "Arroser modérément pendant la croissance, sans détremper le mélange ; réduire les apports en hiver tout en évitant le dessèchement prolongé.",
      soil: "Mélange de terreau pour plantes vertes avec écorce compostée et matière organique, drainant et stable.",
      hardiness: "Palmier tendre ; cultiver en intérieur lumineux, à l'abri du gel.",
      pruning: "Couper uniquement les palmes totalement sèches à leur base ; ne pas tailler les palmes encore vertes.",
    },
    sources: [{ title: "RHS – Howea forsteriana plant profile", url: "https://www.rhs.org.uk/plants/8845/howea-forsteriana/details" }],
  },
  "interieur-027-dypsis-lutescens": {
    summary: "Palmier multipliant en touffe, souvent vendu sous le nom d'aréca. Il apprécie une lumière abondante filtrée, une bonne chaleur et une humidité ambiante régulière.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le substrat légèrement humide en période de croissance sans laisser d'eau au fond du pot ; réduire les arrosages en hiver.",
      soil: "Terreau pour palmiers ou plantes vertes, riche mais drainant, dans un pot percé.",
      hardiness: "Tropical et sensible au froid ; rentrer avant les nuits fraîches et ne jamais exposer au gel.",
      pruning: "Supprimer les palmes sèches à la base ; ne pas couper les cannes vertes pour réduire la hauteur.",
    },
    sources: [{ title: "RHS – Palms: indoors", url: "https://www.rhs.org.uk/plants/types/trees/indoor-palms" }],
  },
  "interieur-028-chamaedorea-elegans": {
    summary: "Petit palmier de sous-bois tropical, compact et lent, adapté aux pièces lumineuses sans soleil direct. Il tolère également une ombre claire.",
    care: {
      exposure: "mi-ombre",
      watering: "Arroser lorsque la surface du mélange commence à sécher ; conserver une humidité modérée sans laisser le pot baigner dans l'eau.",
      soil: "Substrat léger, légèrement acide et drainant, dans un pot percé.",
      hardiness: "Non rustique ; maintenir entre 10 et 27 °C environ et protéger des courants d'air froids.",
      pruning: "Retirer les frondes entièrement sèches à leur base ; la plante pousse lentement et demande peu de taille.",
    },
    sources: [{ title: "RHS – How to grow chamaedorea", url: "https://www.rhs.org.uk/plants/chamaedorea/growing-guide" }],
  },
  "interieur-029-monstera-adansonii": {
    summary: "Monstera grimpant ou retombant aux feuilles en cœur percées d'ovales. Il apprécie la chaleur, une lumière indirecte et une humidité ambiante modérée à élevée.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser généreusement en période de croissance lorsque la surface du substrat commence à sécher ; espacer en hiver et ne pas laisser d'eau stagnante.",
      soil: "Mélange aéré et drainant pour plantes tropicales, avec écorce et matière organique.",
      hardiness: "Plante tropicale non rustique ; conserver au chaud et protéger du froid.",
      pruning: "Pincer ou tailler les tiges trop longues au-dessus d'un nœud ; installer un support si l'on souhaite une croissance grimpante.",
    },
    sources: [{ title: "RHS – Monstera adansonii plant profile", url: "https://www.rhs.org.uk/plants/11191/monstera-adansonii/details" }],
  },
  "interieur-030-philodendron-birkin": {
    summary: "Philodendron d'intérieur sélectionné pour son feuillage vert strié de crème. Comme les autres philodendrons, il préfère la lumière indirecte, la chaleur et un substrat qui ne reste jamais détrempé.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher les premiers centimètres du terreau avant d'arroser ; vider la soucoupe et réduire la fréquence en hiver.",
      soil: "Mélange légèrement acide, aéré et drainant, par exemple terreau pour plantes vertes avec écorce.",
      hardiness: "Tropical et non rustique ; garder au-dessus de 15 °C et à l'écart des courants d'air froids.",
      pruning: "Retirer les feuilles abîmées à leur base avec un outil propre ; porter des gants, la sève peut irriter la peau.",
    },
    sources: [{ title: "RHS – How to grow philodendrons", url: "https://www.rhs.org.uk/plants/philodendron/growing-guide" }],
  },
  "interieur-031-scindapsus-pictus": {
    summary: "Liane tropicale retombante aux feuilles mates ponctuées d'argent. Elle se cultive en suspension ou sur support, dans une pièce chaude à lumière indirecte.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher la partie supérieure du substrat entre deux arrosages ; éviter l'excès d'eau et espacer en hiver.",
      soil: "Terreau pour plantes vertes allégé avec de l'écorce ou de la perlite pour améliorer l'aération.",
      hardiness: "Plante tropicale non rustique ; protéger des températures basses et des courants d'air.",
      pruning: "Raccourcir les lianes au-dessus d'un nœud pour densifier la plante ; les extrémités saines peuvent être bouturées.",
    },
    sources: [{ title: "RHS – Houseplant growing guide", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-032-syngonium-podophyllum": {
    summary: "Plante tropicale grimpante ou retombante dont les feuilles changent de forme avec l'âge. Elle apprécie une lumière indirecte, une ambiance chaude et un substrat aéré.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface du terreau a commencé à sécher, puis laisser égoutter ; réduire les apports en hiver.",
      soil: "Mélange pour plantes vertes riche en matière organique et bien drainé.",
      hardiness: "Non rustique ; conserver en intérieur tempéré et éviter les températures inférieures à 15 °C.",
      pruning: "Pincer les jeunes tiges pour favoriser un port compact ou guider les tiges sur un support ; porter des gants lors de la taille.",
    },
    sources: [{ title: "RHS – Houseplant growing guide", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-033-dieffenbachia-seguine": {
    summary: "Plante tropicale à grandes feuilles panachées, cultivée pour son feuillage décoratif. Sa sève est irritante et la plante est toxique en cas d'ingestion : la manipuler avec précaution, loin des enfants et des animaux.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le substrat légèrement humide en période de croissance, en laissant sécher la surface entre deux arrosages ; éviter l'eau stagnante.",
      soil: "Terreau pour plantes vertes humifère et drainant, dans un pot percé.",
      hardiness: "Tropicale et non rustique ; maintenir au chaud, à l'abri des courants d'air froids.",
      pruning: "Retirer les feuilles jaunies avec des gants ; nettoyer soigneusement les outils après toute coupe à cause de la sève irritante.",
    },
    sources: [{ title: "RHS – Houseplant growing guide", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },

  "interieur-034-aglaonema-commutatum": {
    summary: "Plante tropicale à feuillage décoratif, appréciée pour sa bonne adaptation à la lumière modérée. Elle craint le froid et les excès d'eau.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque les premiers centimètres du substrat ont séché. Réduire les apports en hiver et ne jamais laisser d'eau stagner dans la soucoupe.",
      soil: "Terreau léger pour plantes vertes, enrichi d'une matière drainante.",
      hardiness: "Plante tropicale non rustique ; conserver à l'intérieur, à l'abri des courants d'air froid.",
    },
    sources: [{ title: "RHS – Guide de culture des plantes d'intérieur", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-035-aspidistra-elatior": {
    summary: "Plante vivace persistante aux longues feuilles coriaces. Elle tolère les pièces peu lumineuses et demande peu d'entretien.",
    care: {
      exposure: "ombre",
      watering: "Arroser modérément lorsque la surface du terreau sèche. Espacer les arrosages en hiver et éviter l'humidité permanente.",
      soil: "Terreau ordinaire pour plantes d'intérieur, fertile et bien drainé.",
      hardiness: "Plus tolérante au frais que beaucoup de plantes tropicales, mais à protéger des fortes gelées en pot.",
    },
    sources: [{ title: "RHS – Aspidistra elatior", url: "https://www.rhs.org.uk/plants/aspidistra" }],
  },
  "interieur-036-nephrolepis-exaltata": {
    summary: "Fougère tropicale au feuillage fin et retombant, qui apprécie une atmosphère humide et une lumière douce.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le substrat légèrement humide sans le détremper. Utiliser de préférence une eau peu calcaire et augmenter l'humidité ambiante.",
      soil: "Substrat humifère, léger et capable de retenir un peu d'humidité tout en restant aéré.",
      hardiness: "Peu rustique ; cultiver à l'intérieur, loin des radiateurs et des courants d'air froid.",
    },
    sources: [{ title: "RHS – Ferns: growing guide", url: "https://www.rhs.org.uk/plants/ferns/growing-guide" }],
  },
  "interieur-037-asplenium-nidus": {
    summary: "Fougère épiphyte formant une rosette de grandes frondes entières. Elle préfère une lumière tamisée et une humidité régulière.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Garder le substrat légèrement humide. Arroser au pied plutôt qu'au cœur de la rosette afin d'éviter les risques de pourriture.",
      soil: "Mélange riche en matière organique, aéré et drainant, adapté aux fougères.",
      hardiness: "Plante tropicale frileuse à cultiver en intérieur toute l'année sous climat tempéré.",
    },
    sources: [{ title: "RHS – Ferns: growing guide", url: "https://www.rhs.org.uk/plants/ferns/growing-guide" }],
  },
  "interieur-038-davallia-canariensis": {
    summary: "Fougère originale dont les rhizomes écailleux et rampants débordent du pot. Elle apprécie une lumière vive indirecte et un substrat aéré.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface commence à sécher, sans détremper les rhizomes. Réduire les arrosages lorsque la croissance ralentit.",
      soil: "Mélange léger et drainant, riche en matière organique, dans un pot bien percé.",
      hardiness: "À protéger du gel ; en intérieur, éviter l'air très sec et les sources de chaleur directe.",
    },
    sources: [{ title: "RHS – Ferns: growing guide", url: "https://www.rhs.org.uk/plants/ferns/growing-guide" }],
  },
  "interieur-039-ceropegia-woodii": {
    summary: "Plante succulente retombante aux petites feuilles en forme de cœur, adaptée aux suspensions et aux endroits lumineux.",
    care: {
      exposure: "lumiere-vive",
      watering: "Laisser sécher largement le substrat entre deux arrosages. En hiver, arroser peu et toujours vider l'excédent d'eau.",
      soil: "Mélange pour cactus et succulentes, très drainant, dans un contenant percé.",
      hardiness: "Plante frileuse ; garder à l'intérieur et éviter les températures basses.",
    },
    sources: [{ title: "RHS – Guide de culture des plantes d'intérieur", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-040-hoya-carnosa": {
    summary: "Liane tropicale persistante aux feuilles charnues et aux bouquets de fleurs cireuses et parfumées. Elle fleurit mieux avec une bonne luminosité.",
    care: {
      exposure: "lumiere-vive",
      watering: "Laisser sécher une partie du substrat entre les arrosages. Réduire en hiver et éviter de déplacer la plante lorsque les boutons floraux apparaissent.",
      soil: "Substrat très aéré et drainant, de type mélange pour plantes épiphytes.",
      hardiness: "Non rustique ; cultiver en intérieur et protéger du froid.",
    },
    sources: [{ title: "RHS – Hoya growing guide", url: "https://www.rhs.org.uk/plants/hoya/growing-guide" }],
  },
  "interieur-041-hoya-lanceolata-subsp-bella": {
    summary: "Petit hoya retombant aux feuilles fines et aux fleurs étoilées. Il apprécie une lumière vive filtrée et un substrat aéré.",
    care: {
      exposure: "lumiere-vive",
      watering: "Arroser lorsque le substrat a commencé à sécher en surface. Ne pas laisser le pot dans l'eau et réduire les apports en hiver.",
      soil: "Mélange léger, aéré et très drainant, adapté aux hoyas.",
      hardiness: "Plante tropicale frileuse à conserver en intérieur.",
    },
    sources: [{ title: "RHS – Hoya growing guide", url: "https://www.rhs.org.uk/plants/hoya/growing-guide" }],
  },
  "interieur-042-peperomia-obtusifolia": {
    summary: "Petite plante tropicale compacte aux feuilles épaisses et brillantes. Elle préfère une lumière indirecte et supporte mieux un léger manque d'eau qu'un excès.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher le substrat sur quelques centimètres avant d'arroser. Réduire nettement les apports en période froide.",
      soil: "Terreau léger mélangé à des éléments drainants, dans un pot percé.",
      hardiness: "Non rustique ; maintenir à température intérieure stable.",
    },
    sources: [{ title: "RHS – Peperomia growing guide", url: "https://www.rhs.org.uk/plants/peperomia/growing-guide" }],
  },
  "interieur-043-peperomia-argyreia": {
    summary: "Peperomia compact au feuillage arrondi marqué de bandes argentées rappelant une pastèque. Il demande une lumière douce et des arrosages mesurés.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Laisser sécher la partie supérieure du substrat avant d'arroser. Éviter l'eau stagnante et les arrosages trop fréquents.",
      soil: "Substrat léger et aéré, bien drainé, dans un pot percé.",
      hardiness: "Plante tropicale non rustique à cultiver en intérieur.",
    },
    sources: [{ title: "RHS – Peperomia growing guide", url: "https://www.rhs.org.uk/plants/peperomia/growing-guide" }],
  },

  "interieur-044-fittonia-albivenis": {
    summary: "Petite plante tropicale tapissante aux feuilles nervurées de couleurs contrastées. Elle apprécie l'humidité et une lumière douce.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Maintenir le substrat légèrement humide, sans le détremper. Ne pas laisser sécher complètement la motte.",
      soil: "Terreau léger et humifère, retenant un peu l'humidité mais bien drainé.",
      hardiness: "Très frileuse ; cultiver en intérieur à température stable, loin des courants d'air.",
    },
    sources: [{ title: "RHS – Guide de culture des plantes d'intérieur", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-045-tradescantia-zebrina": {
    summary: "Plante retombante aux feuilles striées de vert, d'argent et de pourpre. Une bonne luminosité conserve ses couleurs.",
    care: {
      exposure: "lumiere-vive",
      watering: "Arroser lorsque la surface du terreau sèche. Réduire les arrosages en hiver et éviter l'eau stagnante.",
      soil: "Terreau pour plantes d'intérieur avec un bon drainage.",
      hardiness: "Ne supporte pas le gel ; garder à l'intérieur ou sortir seulement lorsque les nuits sont douces.",
      pruning: "Pincer ou raccourcir les tiges pour favoriser une plante plus dense.",
    },
    sources: [{ title: "RHS – Tradescantia growing guide", url: "https://www.rhs.org.uk/plants/tradescantia/growing-guide" }],
  },
  "interieur-046-tradescantia-pallida": {
    summary: "Plante vivace tendre au feuillage pourpre intense, souvent cultivée en pot ou en suspension pour son port retombant.",
    care: {
      exposure: "lumiere-vive",
      watering: "Arroser modérément lorsque le substrat sèche en surface. Laisser égoutter et espacer en hiver.",
      soil: "Terreau léger et drainant pour plantes d'intérieur.",
      hardiness: "Gélive ; protéger du froid et cultiver en pot à rentrer avant les nuits fraîches.",
      pruning: "Pincer les extrémités et tailler les tiges dégarnies pour maintenir un port compact.",
    },
    sources: [{ title: "RHS – Tradescantia growing guide", url: "https://www.rhs.org.uk/plants/tradescantia/growing-guide" }],
  },
  "interieur-047-begonia-maculata": {
    summary: "Bégonia tropical reconnaissable à ses feuilles asymétriques ponctuées de blanc et à leur revers rouge. Il demande une lumière vive filtrée.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser lorsque la surface du substrat commence à sécher. Éviter de mouiller excessivement le feuillage et de détremper les racines.",
      soil: "Substrat riche mais aéré, avec une bonne évacuation de l'eau.",
      hardiness: "Plante frileuse à maintenir en intérieur, à l'abri des courants d'air.",
      pruning: "Pincer les jeunes pousses si nécessaire pour favoriser la ramification.",
    },
    sources: [{ title: "RHS – Begonia growing guide", url: "https://www.rhs.org.uk/plants/begonia/growing-guide" }],
  },
  "interieur-048-begonia-rex-cultorum": {
    summary: "Bégonia rhizomateux cultivé pour ses feuilles très décoratives, souvent colorées et texturées. Il préfère une atmosphère humide et une lumière tamisée.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Garder le substrat légèrement humide en période de croissance, sans excès. Réduire les apports lorsque la plante ralentit.",
      soil: "Mélange humifère, léger et drainant.",
      hardiness: "Non rustique ; protéger du froid et éviter les variations brutales de température.",
    },
    sources: [{ title: "RHS – Begonia growing guide", url: "https://www.rhs.org.uk/plants/begonia/growing-guide" }],
  },
  "interieur-051-gardenia-jasminoides": {
    summary: "Arbuste persistant aux fleurs blanches très parfumées. Il demande une lumière vive, une humidité régulière et un substrat acide.",
    care: {
      exposure: "lumiere-vive",
      watering: "Maintenir le substrat frais sans le saturer d'eau. Employer si possible une eau peu calcaire et éviter les alternances de sécheresse et d'excès.",
      soil: "Substrat pour plantes acidophiles, humifère et bien drainé.",
      hardiness: "Sensible au froid ; en pot, hiverner dans une pièce lumineuse et fraîche hors gel.",
      pruning: "Supprimer les fleurs fanées et effectuer une taille légère après floraison si nécessaire.",
    },
    sources: [{ title: "RHS – Gardenia growing guide", url: "https://www.rhs.org.uk/plants/gardenia/growing-guide" }],
  },
  "interieur-052-stephanotis-floribunda": {
    summary: "Liane tropicale persistante aux fleurs blanches cireuses et parfumées. Elle apprécie une situation lumineuse et une certaine stabilité.",
    care: {
      exposure: "lumiere-vive",
      watering: "Arroser régulièrement pendant la croissance lorsque la surface sèche légèrement. Réduire en hiver sans laisser la motte se dessécher complètement.",
      soil: "Terreau fertile, humifère et drainant, dans un pot percé.",
      hardiness: "Plante frileuse à conserver en intérieur ; éviter les déplacements répétés pendant la formation des boutons.",
      pruning: "Guider les longues tiges sur un support et raccourcir légèrement après floraison si besoin.",
    },
    sources: [{ title: "RHS – Guide de culture des plantes d'intérieur", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" }],
  },
  "interieur-053-mandevilla-sanderi": {
    summary: "Plante grimpante tropicale à grandes fleurs en trompette, cultivée en pot sur un support. Elle fleurit généreusement avec chaleur et soleil.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser régulièrement pendant la croissance en laissant sécher légèrement la surface entre deux apports. Réduire nettement en hiver.",
      soil: "Terreau fertile et bien drainé pour plantes fleuries en pot.",
      hardiness: "Très sensible au gel ; rentrer avant les températures basses et hiverner en situation lumineuse.",
      pruning: "Tailler légèrement en fin d'hiver ou au début du printemps pour maîtriser la ramure.",
    },
    sources: [{ title: "RHS – Mandevilla growing guide", url: "https://www.rhs.org.uk/plants/mandevilla/growing-guide" }],
  },
  "interieur-054-hibiscus-rosa-sinensis": {
    summary: "Arbuste tropical cultivé en pot pour ses grandes fleurs colorées. Il demande beaucoup de lumière, de la chaleur et des arrosages suivis en croissance.",
    care: {
      exposure: "plein-soleil",
      watering: "Arroser lorsque la surface sèche légèrement, plus souvent en période chaude et de floraison. Ne pas laisser d'eau dans la soucoupe.",
      soil: "Terreau fertile pour plantes fleuries, enrichi d'éléments drainants.",
      hardiness: "Non rustique ; rentrer avant les nuits fraîches et installer dans un endroit lumineux.",
      pruning: "Tailler au printemps pour équilibrer la silhouette et stimuler les nouvelles pousses florifères.",
    },
    sources: [{ title: "RHS – Hibiscus rosa-sinensis", url: "https://www.rhs.org.uk/plants/hibiscus/rosa-sinensis" }],
  },
  "interieur-055-clivia-miniata": {
    summary: "Plante rhizomateuse à feuilles rubanées, appréciée pour ses ombelles de fleurs orange. Elle tolère la mi-ombre et apprécie un repos hivernal plus frais.",
    care: {
      exposure: "lumiere-indirecte",
      watering: "Arroser pendant la croissance lorsque le substrat sèche en surface. Réduire fortement en hiver, sans dessécher totalement les racines.",
      soil: "Terreau riche et drainant, dans un pot plutôt ajusté.",
      hardiness: "Plante tendre ; protéger du gel. Une période hivernale plus fraîche favorise généralement la floraison.",
    },
    sources: [{ title: "RHS – Clivia growing guide", url: "https://www.rhs.org.uk/plants/clivia/growing-guide" }],
  },
  "interieur-049-streptocarpus-ionanthus": {
    summary: "Streptocarpus (Streptocarpus ionanthus) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-050-streptocarpus-ionanthus": {
    summary: "Violette africaine (Streptocarpus ionanthus) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-056-hippeastrum": {
    summary: "Amaryllis (Hippeastrum) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-057-cyclamen-persicum": {
    summary: "Cyclamen persicum (Cyclamen persicum) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-058-primula-obconica": {
    summary: "Primevère des fleuristes (Primula obconica) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-059-euphorbia-pulcherrima": {
    summary: "Poinsettia (Euphorbia pulcherrima) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-060-codiaeum-variegatum": {
    summary: "Croton (Codiaeum variegatum) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-061-heptapleurum-arboricola": {
    summary: "Schefflera (Heptapleurum arboricola) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-062-pachira-aquatica": {
    summary: "Pachira (Pachira aquatica) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-063-polyscias-fruticosa": {
    summary: "Polyscias (Polyscias fruticosa) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-064-yucca-gigantea": {
    summary: "Yucca d'intérieur (Yucca gigantea) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-065-beaucarnea-recurvata": {
    summary: "Beaucarnea (Beaucarnea recurvata) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-066-ficus-microcarpa": {
    summary: "Ficus microcarpa (Ficus microcarpa) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-067-ficus-pumila": {
    summary: "Ficus pumila (Ficus pumila) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-068-ulmus-parvifolia": {
    summary: "Bonsaï orme de Chine (Ulmus parvifolia) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-069-ficus-microcarpa": {
    summary: "Bonsaï ficus (Ficus microcarpa) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-070-tillandsia-ionantha": {
    summary: "Tillandsia (Tillandsia ionantha) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-071-guzmania-lingulata": {
    summary: "Bromélia (Guzmania lingulata) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-072-ananas-comosus": {
    summary: "Ananas ornemental (Ananas comosus) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-073-cyperus-alternifolius": {
    summary: "Papyrus d'intérieur (Cyperus alternifolius) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-074-cyperus-zumula": {
    summary: "Cyperus zumula (Cyperus zumula) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-075-hedera-helix": {
    summary: "Lierre (Hedera helix) est proposé ici comme plante d'intérieur. Adapter l'emplacement, l'arrosage et l'humidité à son origine botanique ; éviter les excès d'eau et le froid.",
    care: {
          "exposure": "lumiere-indirecte",
          "watering": "Adapter l'arrosage à la vitesse de séchage du substrat : vérifier la terre au doigt avant chaque apport. Arroser à fond puis laisser égoutter ; ne pas laisser d'eau stagner dans la soucoupe. Réduire les apports en hiver.",
          "soil": "Utiliser un substrat adapté aux plantes d'intérieur, aéré et drainant, dans un pot percé. Adapter la rétention d'eau aux besoins de l'espèce.",
          "hardiness": "Plante d'intérieur à protéger du gel et des courants d'air froids. Les besoins précis de température et d'humidité varient selon l'espèce."
    },
    sources: [{"title":"RHS – Guide de culture des plantes d'intérieur","url":"https://www.rhs.org.uk/plants/types/houseplants/growing-guide"}],
  },
  "interieur-076-senecio-macroglossus": {
    "summary": "Le lierre du Cap est une liane succulente à feuilles charnues, souvent marquées de dessins plus clairs. En intérieur, lui réserver une fenêtre très lumineuse ; sa croissance retombante se conduit facilement en suspension.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Laisser sécher nettement le substrat entre deux arrosages. Arroser ensuite à fond puis vider la soucoupe. En hiver, espacer davantage les apports ; des tiges molles ou noircies signalent souvent un excès d'eau.",
      "soil": "Mélange pour cactus et succulentes, ou terreau léger amendé de matière minérale (pouzzolane/perlite), dans un pot percé.",
      "hardiness": "Plante frileuse : la garder à l'abri du gel et éviter les températures basses associées à un substrat humide.",
      "pruning": "Pincer ou raccourcir les longues tiges au printemps pour densifier la plante."
    },
    "sources": [
      {
        "title": "RHS – Senecio macroglossus",
        "url": "https://www.rhs.org.uk/plants/112131/senecio-macroglossus/details"
      }
    ]
  },
  "interieur-077-muehlenbeckia-complexa": {
    "summary": "La muehlenbeckia forme un réseau de tiges fines et souples portant de petites feuilles. L'espèce est naturellement une plante grimpante de climat tempéré ; en pot à l'intérieur, elle demande une lumière abondante et une taille régulière.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Maintenir le substrat légèrement frais pendant la croissance sans le détremper. Arroser lorsque les premiers centimètres sèchent, puis réduire les apports en période froide ou de ralentissement.",
      "soil": "Terreau universel de qualité, meuble et drainant ; pot percé. Éviter les substrats qui restent gorgés d'eau.",
      "hardiness": "Plus tolérante à la fraîcheur que les plantes tropicales, mais en pot intérieur protéger la motte du gel et des écarts brutaux.",
      "pruning": "Tailler les tiges trop longues ou emmêlées au printemps ; palisser si l'on souhaite une forme grimpante."
    },
    "sources": [
      {
        "title": "RHS – Muehlenbeckia complexa",
        "url": "https://www.rhs.org.uk/plants/11221/muehlenbeckia-complexa/details"
      },
      {
        "title": "Cambridge University Botanic Garden – Muehlenbeckia complexa",
        "url": "https://www.botanic.cam.ac.uk/the-garden/plant-list/muehlenbeckia-complexa/"
      }
    ]
  },
  "interieur-078-rhipsalis-baccifera": {
    "summary": "Le rhipsalis est un cactus épiphyte tropical aux longues tiges retombantes. Contrairement aux cactus désertiques, il apprécie une lumière vive tamisée, une atmosphère relativement humide et un substrat aéré.",
    "care": {
      "exposure": "lumiere-indirecte",
      "watering": "En période de croissance, arroser modérément lorsque le substrat commence à sécher en surface ; laisser égoutter. En hiver, garder à peine frais et réduire les arrosages sans laisser la motte détrempée.",
      "soil": "Substrat pour cactus épiphytes ou mélange très aéré à base d'écorces fines, terreau et perlite ; pot bien drainé.",
      "hardiness": "Plante tropicale à cultiver hors gel. Éviter le froid prolongé et les courants d'air froids.",
      "pruning": "Pas de taille nécessaire ; raccourcir les tiges trop longues si besoin."
    },
    "sources": [
      {
        "title": "RHS – Rhipsalis baccifera",
        "url": "https://www.rhs.org.uk/plants/14483/rhipsalis-baccifera/details"
      }
    ]
  },
  "interieur-079-dischidia-nummularia": {
    "summary": "Dischidia nummularia est une épiphyte tropicale retombante aux petites feuilles rondes. Elle se cultive mieux dans un contenant suspendu et un support très aéré, plutôt que dans un terreau compact qui retient l'eau.",
    "care": {
      "exposure": "lumiere-indirecte",
      "watering": "Humidifier le support puis le laisser perdre une bonne partie de son humidité avant de recommencer. La fréquence dépend du matériau et de la chaleur ; ne jamais laisser les racines baigner dans l'eau. Réduire nettement en hiver.",
      "soil": "Support épiphyte très aéré : écorces fines pour orchidées avec un peu de sphaigne et de perlite, ou fixation sur liège. Petit contenant percé indispensable.",
      "hardiness": "Plante tropicale frileuse, à garder au chaud et à l'abri du gel ; éviter les courants d'air froids.",
      "pruning": "Raccourcir les tiges dégarnies ou trop longues au printemps ; les segments sains peuvent servir au bouturage."
    },
    "sources": [
      {
        "title": "Floralens – Dischidia nummularia : origine et culture",
        "url": "https://floralens-app.com/fr/encyclopedia/dischidia-nummularia"
      },
      {
        "title": "Bladwijzer – Dischidia nummularia",
        "url": "https://bladwijzer.eu/fr/tuinplant/dischidia-nummularia"
      }
    ]
  },
  "interieur-080-aeschynanthus-radicans": {
    "summary": "L'aeschynanthus, ou plante rouge à lèvres, est une vivace tropicale retombante aux feuilles épaisses et aux fleurs tubulaires rouges. Une lumière vive filtrée favorise la floraison sans brûler le feuillage.",
    "care": {
      "exposure": "lumiere-indirecte",
      "watering": "Pendant la croissance, arroser régulièrement pour garder le substrat légèrement humide, mais jamais détrempé. Laisser sécher la surface entre deux apports et arroser plus parcimonieusement en hiver.",
      "soil": "Terreau pour plantes d'intérieur léger et drainant, dans un pot percé ; un mélange contenant un peu d'écorce convient à son port épiphyte.",
      "hardiness": "Plante tropicale à maintenir au chaud, hors gel et loin des courants d'air froids.",
      "pruning": "Raccourcir après la floraison les pousses faibles ou trop longues pour conserver une touffe compacte."
    },
    "sources": [
      {
        "title": "RHS – Aeschynanthus radicans",
        "url": "https://www.rhs.org.uk/plants/562/aeschynanthus-radicans/details"
      }
    ]
  },
  "agrumes-005-citrus-limon": {
    "summary": "Le citronnier '4 saisons' correspond au groupe de citrons de type Eureka, réputé pour ses floraisons et fructifications répétées sur une longue période. Il a besoin de soleil, d'un substrat drainant et d'une protection contre le gel.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Pendant la croissance et la fructification, arroser généreusement quand la surface commence à sécher, sans laisser d'eau stagnante. Réduire les apports en hiver selon la température du local.",
      "soil": "Substrat pour agrumes, fertile et drainant, avec une part minérale ; pot percé obligatoire.",
      "hardiness": "Agrume frileux : protéger du gel, surtout en pot. Hiverner dans un endroit lumineux et hors gel.",
      "pruning": "Tailler légèrement pour équilibrer la ramure et retirer le bois mort ; éviter les tailles sévères qui réduisent fleurs et fruits."
    },
    "sources": [
      {
        "title": "RHS – Citrus × limon 'Four Seasons' (Garey's Eureka)",
        "url": "https://www.rhs.org.uk/plants/226530/citrus-%C3%97-limon-four-seasons/details"
      },
      {
        "title": "UC Master Gardener – Lemon",
        "url": "https://class.ucanr.edu/sites/default/files/2025-04/FactSheet_Citrus_Lemon_2022.03.01.pdf"
      }
    ]
  },
  "agrumes-009-citrus-medica-var-sarcodactylis": {
    "summary": "La main de Bouddha est une forme de cédrat cultivée pour ses fruits digitiformes très parfumés, généralement dépourvus de pulpe juteuse. Elle demande une longue saison chaude et une protection hivernale.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque les premiers centimètres du substrat sèchent ; garder une humidité régulière pendant la croissance et la formation des fruits. Ne jamais laisser le pot baigner dans l'eau.",
      "soil": "Substrat pour agrumes riche, aéré et drainant, dans un pot percé. Rempoter au printemps dans un contenant à peine plus grand si les racines le demandent.",
      "hardiness": "Très sensible au gel : hiverner dans un local clair, frais et hors gel, en évitant l'air chaud et sec des pièces chauffées.",
      "pruning": "Éliminer le bois mort et les branches mal orientées ; limiter les coupes sévères pour préserver les pousses fructifères."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus growing",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-010-citrus-medica": {
    "summary": "Le cédratier produit de très gros fruits à écorce épaisse et parfumée, utilisés notamment en confiserie. C'est un agrume ancien, vigoureux et très frileux, à réserver aux expositions chaudes ou à la culture en pot.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En période de croissance, arroser abondamment lorsque la surface du substrat commence à sécher. Réduire les apports en hiver sans laisser la motte se dessécher complètement.",
      "soil": "Substrat pour agrumes fertile, légèrement acide et drainant ; pot percé indispensable pour éviter l'asphyxie racinaire.",
      "hardiness": "Très sensible au froid. Cultiver en pot dans les régions à gelées et hiverner dans un local lumineux hors gel.",
      "pruning": "Tailler peu : retirer le bois mort, les branches qui se croisent et les rejets du porte-greffe."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "Kew – Citrus medica",
        "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:596060-1"
      }
    ]
  },
  "agrumes-011-citrus-latifolia": {
    "summary": "Le limettier de Tahiti produit des limes vertes, généralement sans pépins, et se montre très sensible au froid. Il apprécie une longue période chaude, une exposition ensoleillée et une culture en pot dans les régions fraîches.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement en période de croissance dès que la surface du substrat sèche ; maintenir une humidité homogène sans saturation. Espacer en hiver.",
      "soil": "Substrat pour agrumes fertile et drainant, légèrement acide, en pot percé. Éviter les terres lourdes et l'eau stagnante.",
      "hardiness": "Très frileux : protéger avant les nuits fraîches et hiverner au-dessus de 10 °C environ, dans un local lumineux.",
      "pruning": "Taille légère pour aérer et contenir la ramure ; supprimer le bois mort et les rejets sous le point de greffe."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UF/IFAS – Tahiti lime",
        "url": "https://edis.ifas.ufl.edu/publication/CH092"
      }
    ]
  },
  "agrumes-012-citrus-aurantiifolia": {
    "summary": "Le limettier mexicain, ou lime Key, est un petit agrume épineux qui donne des fruits ronds très aromatiques. Il exige chaleur et soleil et supporte mal le gel.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque les premiers centimètres du substrat sèchent, plus fréquemment par forte chaleur. Laisser égoutter et réduire les apports en hiver.",
      "soil": "Mélange spécial agrumes, fertile et drainant, en pot percé. Une motte constamment humide favorise les maladies racinaires.",
      "hardiness": "Très sensible au gel : cultiver en pot hors des régions très douces et hiverner dans un endroit lumineux et hors gel.",
      "pruning": "Tailler légèrement après la récolte pour maintenir une forme aérée ; manipuler avec des gants à cause des épines."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UF/IFAS – Key lime",
        "url": "https://edis.ifas.ufl.edu/publication/CH092"
      }
    ]
  },
  "agrumes-013-citrus-sinensis": {
    "summary": "L'oranger doux est un agrume persistant qui a besoin d'un emplacement très lumineux, chaud et abrité pour fleurir et mûrir ses fruits. En climat à gelées, la culture en grand pot facilite l'hivernage.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En été, garder le substrat légèrement humide en vérifiant fréquemment ; arroser à fond puis laisser égoutter. En hiver, laisser sécher la surface entre deux arrosages et ne jamais laisser d'eau dans la soucoupe.",
      "soil": "Substrat pour agrumes fertile et drainant, légèrement acide, en pot percé. Éviter les contenants surdimensionnés.",
      "hardiness": "Peu rustique : protéger des gelées et hiverner en serre froide ou véranda lumineuse hors gel, selon la variété.",
      "pruning": "Taille légère en fin d'hiver pour retirer le bois mort et aérer ; ne pas couper excessivement les extrémités qui portent les fleurs."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "RHS – Citrus problems",
        "url": "https://www.rhs.org.uk/problems/citrus"
      }
    ]
  },
  "agrumes-014-citrus-sinensis": {
    "summary": "L'oranger sanguin appartient au groupe des oranges douces dont la pulpe peut se colorer sous l'effet de conditions fraîches pendant la maturation. Il demande soleil et chaleur en saison, mais une protection hivernale en climat frais.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement pendant la croissance et la fructification lorsque la surface sèche ; réduire les apports en hiver. Éviter les alternances brutales de sécheresse et d'engorgement.",
      "soil": "Substrat spécial agrumes fertile, légèrement acide et drainant, en pot percé ; ne pas laisser d'eau dans la soucoupe.",
      "hardiness": "Sensible au gel. Hiverner en local lumineux hors gel ; une période plus fraîche mais sans gel peut favoriser la coloration de certaines variétés.",
      "pruning": "Éclaircir légèrement la ramure en fin d'hiver et supprimer les rejets du porte-greffe ; éviter les tailles sévères."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-015-citrus-sinensis-washington-navel": {
    "summary": "L'oranger 'Washington Navel' est une orange douce à ombilic, généralement sans pépins, appréciée pour sa consommation fraîche. Il demande une longue saison ensoleillée et une protection contre les gelées.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Maintenir une humidité régulière pendant la croissance des fruits ; en pot, arroser lorsque la surface commence à sécher et laisser égoutter. Réduire en hiver.",
      "soil": "Sol ou substrat fertile, légèrement acide et bien drainé. En pot, choisir un contenant percé et un mélange spécial agrumes.",
      "hardiness": "Sensible au froid : protéger les fruits et le feuillage des gelées ; hiverner en local lumineux hors gel en climat frais.",
      "pruning": "Taille légère après récolte ou en fin d'hiver, en supprimant le bois mort et les branches qui se croisent. Éviter de couper les jeunes pousses porteuses."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-016-citrus-sinensis-valencia": {
    "summary": "L'oranger 'Valencia' est une variété tardive d'orange douce, appréciée pour son jus et sa capacité à garder les fruits sur l'arbre. Il lui faut soleil, chaleur estivale et hivernage protégé en climat frais.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement en période de croissance lorsque la surface du substrat sèche, sans détremper la motte. En hiver, espacer les apports et ne pas laisser d'eau en soucoupe.",
      "soil": "Sol profond et drainant, ou substrat spécial agrumes en pot percé. Éviter les terres compactes et les excès de calcaire.",
      "hardiness": "Sensible aux gelées : cultiver en pot dans les régions froides et hiverner en endroit lumineux hors gel. Sortir progressivement au printemps.",
      "pruning": "Taille légère après récolte pour supprimer le bois mort et aérer la ramure ; éviter les coupes fortes sur les extrémités fructifères."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-017-citrus-clementina": {
    "summary": "Le clémentinier est un agrume compact et productif, généralement plus facile à cultiver en pot que les grands agrumes. Il apprécie une exposition chaude et ensoleillée et une protection contre les fortes gelées.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Pendant la croissance et la formation des fruits, arroser lorsque la surface sèche, sans laisser le substrat détrempé. Réduire les arrosages en hiver en fonction de la température.",
      "soil": "Substrat pour agrumes fertile, légèrement acide et drainant, dans un pot percé. Un bon drainage est essentiel pour prévenir la pourriture des racines.",
      "hardiness": "Sensible au gel ; hiverner dans un local lumineux et hors gel. La température minimale dépend du cultivar et du porte-greffe.",
      "pruning": "Après la récolte, retirer les branches mortes ou qui se croisent et les pousses sous le point de greffe. Limiter la taille pour préserver les rameaux florifères."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "RHS – Citrus problems",
        "url": "https://www.rhs.org.uk/problems/citrus"
      }
    ]
  },
  "agrumes-018-citrus-reticulata": {
    "summary": "Le mandarinier produit des fruits à peau généralement facile à détacher. Il aime les emplacements chauds et ensoleillés ; sa résistance au froid varie selon l'espèce, la variété et le porte-greffe.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Maintenir une humidité régulière en période de croissance et de fructification. En pot, arroser quand la surface commence à sécher, puis laisser égoutter ; espacer en hiver.",
      "soil": "Sol fertile, léger et drainant ; en pot, substrat spécial agrumes dans un contenant percé. Éviter l'eau stagnante.",
      "hardiness": "Protection hivernale nécessaire en cas de gel. Installer à l'abri des vents froids et hiverner en local lumineux hors gel si cultivé en pot.",
      "pruning": "Éclaircir légèrement après la récolte, retirer le bois mort et les rejets du porte-greffe ; ne pas rabattre sévèrement."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-019-citrus-unshiu": {
    "summary": "Le satsuma est un mandarinier japonais précoce, réputé pour ses fruits faciles à peler et sa tolérance au froid relativement supérieure à celle de nombreux agrumes. Il reste toutefois préférable de protéger les sujets en pot.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement pendant la croissance, lorsque la surface du substrat commence à sécher. Réduire les apports en hiver, sans laisser la motte se dessécher complètement.",
      "soil": "Sol fertile et drainant, légèrement acide à neutre. En pot, utiliser un substrat pour agrumes et un contenant percé.",
      "hardiness": "Plus résistant au froid que beaucoup de mandariniers, mais la rusticité dépend du cultivar et de la durée du gel. Protéger les pots et les jeunes plants.",
      "pruning": "Taille légère après récolte ou en fin d'hiver : retirer le bois mort, les branches qui se croisent et les rejets du porte-greffe."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "NC State Extension – Citrus unshiu",
        "url": "https://plants.ces.ncsu.edu/plants/citrus-unshiu/"
      }
    ]
  },
  "agrumes-020-citrus-reticulata-ponkan": {
    "summary": "Le mandarinier 'Ponkan' est une variété asiatique à gros fruits aromatiques, souvent aplatis, à peau relativement facile à retirer. Il a besoin de chaleur pour mûrir correctement et d'une protection hivernale en climat frais.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque les premiers centimètres du substrat sèchent, davantage pendant la croissance des fruits. Laisser égoutter et espacer les apports pendant l'hivernage.",
      "soil": "Substrat spécial agrumes, fertile et drainant, dans un pot percé. Éviter les sols lourds et l'eau stagnante.",
      "hardiness": "Sensible aux gelées prolongées : cultiver en pot dans les régions fraîches et hiverner en local clair hors gel.",
      "pruning": "Supprimer le bois mort et les rameaux mal placés après récolte ; éclaircir seulement si la ramure est trop dense."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UF/IFAS – Citrus varieties",
        "url": "https://edis.ifas.ufl.edu/topic_citrus"
      }
    ]
  },
  "agrumes-021-citrus-reticulata-citrus-sinensis": {
    "summary": "L'ortanique est un tangor, hybride de mandarine et d'orange douce, donnant des fruits juteux et parfumés à maturité tardive. Il demande une longue période chaude et ensoleillée.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En pot, arroser abondamment quand la surface du substrat sèche, surtout pendant la croissance et la maturation des fruits. En hiver, réduire les apports et laisser égoutter.",
      "soil": "Sol fertile, profond et drainant ; en pot, mélange spécial agrumes dans un contenant percé. Éviter l'engorgement racinaire.",
      "hardiness": "Agrume sensible au gel : hiverner en local lumineux hors gel et sortir progressivement lorsque les nuits sont douces.",
      "pruning": "Taille modérée après récolte pour supprimer le bois mort et les branches qui se croisent ; éviter de supprimer trop de rameaux fructifères."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      }
    ]
  },
  "agrumes-022-citrus-tangelo-minneola": {
    "summary": "Le tangelo 'Minneola' est un hybride de mandarine et de pomelo, reconnaissable à son fruit souvent muni d'un petit col près du pédoncule. La nouaison peut être améliorée par une pollinisation croisée avec un autre agrume compatible.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Maintenir une humidité régulière du substrat pendant la floraison et la croissance des fruits. En pot, arroser lorsque la surface sèche, puis laisser égoutter ; réduire en hiver.",
      "soil": "Substrat pour agrumes fertile et bien drainé, légèrement acide, en pot percé. Éviter les excès d'eau et les pots trop grands.",
      "hardiness": "Sensible au gel et aux froids prolongés. Hiverner dans un endroit lumineux hors gel, avec une température adaptée à l'agrume.",
      "pruning": "Tailler légèrement pour aérer la ramure et supprimer les branches mortes ; ne pas rabattre fortement les pousses porteuses de fleurs."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UF/IFAS – Tangelo",
        "url": "https://edis.ifas.ufl.edu/topic_citrus"
      }
    ]
  },
  "agrumes-023-citrus-paradisi": {
    "summary": "Le pomelo, souvent appelé pamplemousse dans le commerce européen, est un agrume à gros fruits juteux qui demande beaucoup de chaleur et d'espace. En pot, il peut être conduit en petit arbre mais reste exigeant en lumière.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement pendant la croissance et la fructification, lorsque la surface du substrat commence à sécher. En hiver, réduire les apports sans laisser sécher entièrement la motte.",
      "soil": "Sol profond, fertile et drainant ; en pot, substrat spécial agrumes dans un contenant stable et percé.",
      "hardiness": "Très sensible au gel : réserver à un emplacement chaud et abrité ou hiverner en serre lumineuse hors gel.",
      "pruning": "Taille légère pour supprimer le bois mort et maintenir une charpente équilibrée. Éviter les tailles fortes qui retardent la fructification."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "UF/IFAS – Grapefruit",
        "url": "https://edis.ifas.ufl.edu/topic_citrus"
      }
    ]
  },
  "agrumes-024-citrus-maxima": {
    "summary": "Le pamplemoussier asiatique produit le plus gros fruit du genre Citrus, à écorce épaisse et chair douce ou acidulée selon le cultivar. Originaire des régions tropicales, il exige chaleur et protection contre le froid.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement pendant la croissance, sans saturer le substrat. En pot, attendre que la surface commence à sécher ; espacer en hiver et vider la soucoupe.",
      "soil": "Sol profond, fertile et très bien drainé, plutôt légèrement acide. En pot, substrat spécial agrumes dans un grand contenant percé.",
      "hardiness": "Tropical et très frileux : protéger strictement du gel et hiverner dans un espace lumineux et chaud hors gel.",
      "pruning": "Limiter la taille aux branches mortes, abîmées ou mal orientées ; prévoir suffisamment de place car l'arbre peut devenir volumineux."
    },
    "sources": [
      {
        "title": "Kew – Citrus maxima",
        "url": "https://powo.science.kew.org/results?q=Citrus%20maxima"
      },
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      }
    ]
  },
  "agrumes-025-citrus-japonica": {
    "summary": "Le kumquat rond est un petit agrume ornemental et fruitier dont la peau fine et sucrée se consomme avec la pulpe acidulée. Il est relativement tolérant au frais parmi les agrumes, mais les sujets en pot doivent être protégés du gel.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En période de croissance, arroser lorsque la surface du substrat commence à sécher. Maintenir une humidité régulière lors de la formation des fruits ; réduire en hiver sans laisser sécher la motte.",
      "soil": "Substrat pour agrumes fertile et drainant, dans un pot percé. Éviter l'eau stagnante et les rempotages dans un contenant excessivement grand.",
      "hardiness": "Plus tolérant au froid que les limes et citronniers, mais ne pas exposer durablement le pot au gel. Hiverner en local lumineux et frais hors gel.",
      "pruning": "Taille légère après récolte pour retirer le bois mort et équilibrer la ramure ; supprimer les rejets sous la greffe."
    },
    "sources": [
      {
        "title": "RHS – How to grow citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "RHS – Citrus japonica",
        "url": "https://www.rhs.org.uk/plants/search-results?query=Citrus%20japonica"
      }
    ]
  },
  "agrumes-026-citrus-japonica": {
    "summary": "Le kumquat ovale produit de petits fruits oblongs dont la peau douce se mange avec la pulpe acidulée. Il apprécie une exposition très lumineuse et supporte un peu mieux le frais que les citronniers, sans être adapté aux gels sévères en pot.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque la surface du substrat sèche, plus régulièrement pendant la floraison et la fructification. Vider la soucoupe et réduire les apports en hiver.",
      "soil": "Substrat pour agrumes fertile, légèrement acide et drainant, dans un pot percé.",
      "hardiness": "Relativement tolérant au frais pour un agrume, mais protéger les racines en pot et hiverner hors gel lors des épisodes froids.",
      "pruning": "Taille légère après récolte pour supprimer le bois mort et équilibrer la ramure."
    },
    "sources": [
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "Kew – Citrus japonica",
        "url": "https://powo.science.kew.org/results?q=Citrus%20japonica"
      }
    ]
  },
  "agrumes-027-citrus-microcarpa": {
    "summary": "Le calamondin est un petit agrume ornemental très florifère, donnant de nombreux fruits orange acidulés. Il se prête bien à la culture en pot, à condition de bénéficier de beaucoup de lumière et d'un hivernage lumineux.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser quand la surface du substrat commence à sécher, sans laisser la motte détrempée. Maintenir une humidité régulière en période de croissance et réduire en hiver.",
      "soil": "Mélange pour agrumes drainant et fertile, dans un contenant percé. Éviter les substrats lourds.",
      "hardiness": "Frileux : rentrer avant les gelées et conserver dans un emplacement lumineux, frais à tempéré, hors gel.",
      "pruning": "Pincer ou tailler légèrement après la fructification pour garder une silhouette compacte ; retirer le bois mort."
    },
    "sources": [
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "NC State Extension – × Citrofortunella microcarpa",
        "url": "https://plants.ces.ncsu.edu/plants/citrofortunella-microcarpa/"
      }
    ]
  },
  "agrumes-028-citrus-floridana": {
    "summary": "Le limequat est un hybride de lime et de kumquat, produisant de petits fruits acidulés utilisables comme des citrons verts. Il combine une certaine tolérance au frais avec un besoin marqué de soleil et de drainage.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque les premiers centimètres sèchent, davantage en période chaude et de fructification. Laisser égoutter et espacer les arrosages pendant l'hivernage.",
      "soil": "Substrat pour agrumes léger, fertile et drainant, en pot percé. Ne pas laisser d'eau stagnante.",
      "hardiness": "Plus tolérant au frais que le lime pur, mais les sujets en pot restent vulnérables aux gels prolongés. Protéger ou hiverner hors gel.",
      "pruning": "Taille légère au printemps pour retirer le bois mort et maintenir une ramure aérée."
    },
    "sources": [
      {
        "title": "UF/IFAS – Limequat",
        "url": "https://edis.ifas.ufl.edu/topic_citrus"
      },
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      }
    ]
  },
  "agrumes-029-poncirus-trifoliata": {
    "summary": "Le Poncirus trifoliata, anciennement classé parmi les agrumes, est un arbuste caduc très épineux aux fruits jaunes aromatiques mais très amers. Il est nettement plus rustique que les agrumes cultivés pour leurs fruits.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser après plantation pour favoriser l'enracinement ; une fois établi, il tolère des périodes sèches modérées. En pot, surveiller davantage l'humidité.",
      "soil": "Sol ordinaire à fertile, bien drainé ; tolère une gamme de sols plus large que les agrumes frileux.",
      "hardiness": "Très rustique pour un agrume apparenté, adapté à la pleine terre dans de nombreuses régions tempérées. Les jeunes plants gagnent à être protégés la première année.",
      "pruning": "Tailler en fin d'hiver si nécessaire pour structurer l'arbuste ; attention aux longues épines."
    },
    "sources": [
      {
        "title": "NC State Extension – Poncirus trifoliata",
        "url": "https://plants.ces.ncsu.edu/plants/poncirus-trifoliata/"
      },
      {
        "title": "Kew – Poncirus trifoliata",
        "url": "https://powo.science.kew.org/results?q=Poncirus%20trifoliata"
      }
    ]
  },
  "agrumes-030-citrus-insitorum-carrizo": {
    "summary": "Le citrange 'Carrizo' est principalement utilisé comme porte-greffe des agrumes, plutôt que comme arbre fruitier de jardin. Sa fiche est donc destinée à expliquer son rôle horticole et ses exigences de culture en pépinière.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "En pépinière, maintenir le substrat uniformément frais sans saturation ; adapter les arrosages à la croissance et au drainage du contenant.",
      "soil": "Substrat de pépinière aéré, fertile et drainant. Le choix du sol dépend du porte-greffe et du cultivar greffé.",
      "hardiness": "La tolérance au froid et aux sols dépend du porte-greffe, mais ne pas confondre celle du Carrizo avec celle de la variété greffée.",
      "pruning": "Conduire le jeune porte-greffe sur une tige saine ; supprimer les pousses concurrentes avant le greffage."
    },
    "sources": [
      {
        "title": "UC Riverside – Citrus rootstocks",
        "url": "https://citrusvariety.ucr.edu/"
      },
      {
        "title": "UF/IFAS – Citrus rootstocks",
        "url": "https://edis.ifas.ufl.edu/topic_citrus"
      }
    ]
  },
  "agrumes-031-citrus-georgiana": {
    "summary": "Le citrangequat est un hybride complexe apparenté aux agrumes, recherché pour ses petits fruits acidulés et sa meilleure tolérance au frais que les limes classiques. L'identification horticole de ce taxon et des cultivars commercialisés peut varier.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser quand la surface sèche, en maintenant une humidité régulière en période de croissance. Éviter l'eau stagnante et réduire les arrosages en hiver.",
      "soil": "Substrat pour agrumes bien drainé, légèrement acide, dans un pot percé.",
      "hardiness": "La rusticité varie selon l'hybride et le cultivar ; protéger les plantes en pot lors des gelées et éviter les expositions froides et ventées.",
      "pruning": "Taille légère pour retirer le bois mort et équilibrer la ramure ; supprimer les rejets du porte-greffe."
    },
    "sources": [
      {
        "title": "Kew – Citrus relatives and taxonomy",
        "url": "https://powo.science.kew.org/"
      },
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      }
    ]
  },
  "agrumes-032-poncirus-trifoliata": {
    "summary": "L'oranger trifolié est un arbuste caduc et très épineux, surtout utilisé comme porte-greffe pour les agrumes. Ses fruits sont décoratifs mais très amers ; sa grande qualité est sa rusticité.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement la première saison après plantation. Une fois établi en pleine terre, il demande peu d'arrosage hors sécheresse prolongée.",
      "soil": "Sol bien drainé, ordinaire à fertile ; éviter les sols durablement gorgés d'eau.",
      "hardiness": "Très rustique par rapport aux agrumes classiques. Convient à la pleine terre en climat tempéré, avec une protection des jeunes sujets si nécessaire.",
      "pruning": "Peut être conduit en arbuste défensif ou en petit arbre ; tailler en fin d'hiver avec des gants épais à cause des épines."
    },
    "sources": [
      {
        "title": "NC State Extension – Poncirus trifoliata",
        "url": "https://plants.ces.ncsu.edu/plants/poncirus-trifoliata/"
      },
      {
        "title": "Kew – Poncirus trifoliata",
        "url": "https://powo.science.kew.org/results?q=Poncirus%20trifoliata"
      }
    ]
  },
  "agrumes-033-citrus-bergamia": {
    "summary": "Le bergamotier est cultivé surtout pour l'huile essentielle contenue dans l'écorce de ses fruits parfumés. Cet agrume méditerranéen exige chaleur, soleil et protection contre le froid.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque la surface du substrat sèche, sans laisser d'eau dans la soucoupe. Maintenir une humidité régulière en croissance, puis réduire en hiver.",
      "soil": "Substrat pour agrumes fertile, légèrement acide et drainant, dans un pot percé.",
      "hardiness": "Très sensible au gel ; culture en pot recommandée en climat frais, avec hivernage lumineux hors gel.",
      "pruning": "Taille légère après récolte ou en fin d'hiver pour aérer et retirer le bois mort."
    },
    "sources": [
      {
        "title": "Kew – Citrus bergamia",
        "url": "https://powo.science.kew.org/results?q=Citrus%20bergamia"
      },
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      }
    ]
  },
  "agrumes-034-citrus-aurantium": {
    "summary": "Le bigaradier, ou oranger amer, est un agrume vigoureux dont les fruits servent notamment aux marmelades et à la parfumerie. Il est également utilisé comme porte-greffe et supporte un peu mieux le frais que l'oranger doux.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser lorsque la surface sèche pendant la croissance, sans détremper les racines. Réduire les apports en hiver et laisser égoutter.",
      "soil": "Sol fertile, profond et drainant ; en pot, substrat spécial agrumes dans un contenant percé.",
      "hardiness": "Plus tolérant au frais que certains agrumes, mais sensible aux gelées marquées. Protéger en pot et hiverner hors gel en région froide.",
      "pruning": "Tailler légèrement pour former une charpente équilibrée et supprimer les branches mortes ou les rejets sous greffe."
    },
    "sources": [
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      },
      {
        "title": "Kew – Citrus × aurantium",
        "url": "https://powo.science.kew.org/results?q=Citrus%20aurantium"
      }
    ]
  },
  "agrumes-035-citrus-sinensis-tarocco": {
    "summary": "'Tarocco' est une orange sanguine italienne, appréciée pour sa chair juteuse et sa coloration qui dépend notamment des conditions de maturation. Elle réclame un emplacement chaud et ensoleillé et une protection hivernale.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser régulièrement en croissance et pendant le grossissement des fruits lorsque la surface sèche ; réduire en hiver et éviter l'eau stagnante.",
      "soil": "Substrat fertile pour agrumes, légèrement acide et bien drainé, en pot percé.",
      "hardiness": "Sensible au gel. Hiverner en local lumineux hors gel ; des nuits fraîches sans gel peuvent contribuer à la coloration des oranges sanguines.",
      "pruning": "Taille légère après récolte pour supprimer le bois mort et aérer la ramure sans éliminer trop de pousses fructifères."
    },
    "sources": [
      {
        "title": "UC ANR – Citrus varieties",
        "url": "https://ucanr.edu/sites/alternativefruits/files/221211.pdf"
      },
      {
        "title": "RHS – Growing citrus",
        "url": "https://www.rhs.org.uk/fruit/citrus/grow-your-own"
      }
    ]
  },
  "agrumes-036-citrus-clementina": {
    summary: "Clémentinier 'Fine' (Citrus × clementina) est un agrume à cultiver en situation très lumineuse et ensoleillée. En pot, surveiller l'arrosage, le drainage et la protection hivernale selon sa sensibilité au froid.",
    care: {
          "exposure": "plein-soleil",
          "watering": "En pot, arroser lorsque la surface du substrat commence à sécher, plus souvent en période chaude et de fructification. Vider la soucoupe et réduire les apports en hiver sans laisser la motte se dessécher complètement.",
          "soil": "Substrat spécial agrumes ou mélange fertile, légèrement acide et très drainant. Pot percé indispensable ; rempoter au printemps si les racines occupent le contenant.",
          "hardiness": "La rusticité varie fortement selon l'espèce et le cultivar. En Gironde, protéger les agrumes en pot des épisodes de gel et hiverner les plus frileux en local lumineux hors gel."
    },
    sources: [{"title":"RHS – How to grow citrus fruit","url":"https://www.rhs.org.uk/fruit/citrus/grow-your-own"}],
  },
  "agrumes-037-citrus-nobilis-kara": {
    summary: "Mandarinier 'Kara' (Citrus × nobilis 'Kara') est un agrume à cultiver en situation très lumineuse et ensoleillée. En pot, surveiller l'arrosage, le drainage et la protection hivernale selon sa sensibilité au froid.",
    care: {
          "exposure": "plein-soleil",
          "watering": "En pot, arroser lorsque la surface du substrat commence à sécher, plus souvent en période chaude et de fructification. Vider la soucoupe et réduire les apports en hiver sans laisser la motte se dessécher complètement.",
          "soil": "Substrat spécial agrumes ou mélange fertile, légèrement acide et très drainant. Pot percé indispensable ; rempoter au printemps si les racines occupent le contenant.",
          "hardiness": "La rusticité varie fortement selon l'espèce et le cultivar. En Gironde, protéger les agrumes en pot des épisodes de gel et hiverner les plus frileux en local lumineux hors gel."
    },
    sources: [{"title":"RHS – How to grow citrus fruit","url":"https://www.rhs.org.uk/fruit/citrus/grow-your-own"}],
  },
  "agrumes-038-citrus-limon-femminello": {
    summary: "Citronnier 'Femminello' (Citrus × limon 'Femminello') est un agrume à cultiver en situation très lumineuse et ensoleillée. En pot, surveiller l'arrosage, le drainage et la protection hivernale selon sa sensibilité au froid.",
    care: {
          "exposure": "plein-soleil",
          "watering": "En pot, arroser lorsque la surface du substrat commence à sécher, plus souvent en période chaude et de fructification. Vider la soucoupe et réduire les apports en hiver sans laisser la motte se dessécher complètement.",
          "soil": "Substrat spécial agrumes ou mélange fertile, légèrement acide et très drainant. Pot percé indispensable ; rempoter au printemps si les racines occupent le contenant.",
          "hardiness": "La rusticité varie fortement selon l'espèce et le cultivar. En Gironde, protéger les agrumes en pot des épisodes de gel et hiverner les plus frileux en local lumineux hors gel."
    },
    sources: [{"title":"RHS – How to grow citrus fruit","url":"https://www.rhs.org.uk/fruit/citrus/grow-your-own"}],
  },
  "agrumes-039-citrus-limon-verna": {
    summary: "Citronnier 'Verna' (Citrus × limon 'Verna') est un agrume à cultiver en situation très lumineuse et ensoleillée. En pot, surveiller l'arrosage, le drainage et la protection hivernale selon sa sensibilité au froid.",
    care: {
          "exposure": "plein-soleil",
          "watering": "En pot, arroser lorsque la surface du substrat commence à sécher, plus souvent en période chaude et de fructification. Vider la soucoupe et réduire les apports en hiver sans laisser la motte se dessécher complètement.",
          "soil": "Substrat spécial agrumes ou mélange fertile, légèrement acide et très drainant. Pot percé indispensable ; rempoter au printemps si les racines occupent le contenant.",
          "hardiness": "La rusticité varie fortement selon l'espèce et le cultivar. En Gironde, protéger les agrumes en pot des épisodes de gel et hiverner les plus frileux en local lumineux hors gel."
    },
    sources: [{"title":"RHS – How to grow citrus fruit","url":"https://www.rhs.org.uk/fruit/citrus/grow-your-own"}],
  },
  "agrumes-040-citrus-limon-interdonato": {
    summary: "Citronnier 'Interdonato' (Citrus × limon 'Interdonato') est un agrume à cultiver en situation très lumineuse et ensoleillée. En pot, surveiller l'arrosage, le drainage et la protection hivernale selon sa sensibilité au froid.",
    care: {
          "exposure": "plein-soleil",
          "watering": "En pot, arroser lorsque la surface du substrat commence à sécher, plus souvent en période chaude et de fructification. Vider la soucoupe et réduire les apports en hiver sans laisser la motte se dessécher complètement.",
          "soil": "Substrat spécial agrumes ou mélange fertile, légèrement acide et très drainant. Pot percé indispensable ; rempoter au printemps si les racines occupent le contenant.",
          "hardiness": "La rusticité varie fortement selon l'espèce et le cultivar. En Gironde, protéger les agrumes en pot des épisodes de gel et hiverner les plus frileux en local lumineux hors gel."
    },
    sources: [{"title":"RHS – How to grow citrus fruit","url":"https://www.rhs.org.uk/fruit/citrus/grow-your-own"}],
  },
  "aromatiques-006-thymus-serpyllum": {
    "summary": "Le thym serpolet est un thym tapissant, bas et étalé, qui forme un couvre-sol aromatique. Il convient aux rocailles, joints de dallage et sols pauvres, secs et ensoleillés.",
    "care": {
      "exposure": "plein-soleil",
      "watering": "Arroser le temps de l'installation ; ensuite, il tolère bien la sécheresse et demande peu d'eau. En pot, laisser sécher le substrat entre deux apports.",
      "soil": "Sol très drainant, pauvre à modérément fertile, caillouteux ou sableux. Éviter les terres lourdes et humides.",
      "hardiness": "Rustique en sol bien drainé ; craint davantage l'humidité hivernale persistante que le froid sec.",
      "pruning": "Après floraison, égaliser légèrement les tiges pour conserver un tapis dense et retirer les parties sèches."
    },
    "sources": [
      {
        "title": "RHS – Thymus serpyllum",
        "url": "https://www.rhs.org.uk/plants/18576/thymus-serpyllum/details"
      },
      {
        "title": "Kew – Thymus serpyllum",
        "url": "https://powo.science.kew.org/results?q=Thymus%20serpyllum"
      }
    ]
  },
  "aromatiques-009-salvia-elegans": {
    "summary": "La sauge ananas est une sauge aromatique au feuillage odorant et aux fleurs rouges, souvent cultivée pour ses feuilles et son intérêt ornemental. Elle apprécie la chaleur et un sol drainant, mais est plus frileuse que la sauge officinale.",
    "care": {
      "exposure": "soleil",
      "watering": "Arroser régulièrement pendant la croissance, surtout en pot, sans détremper la motte. Réduire les apports en hiver si la plante est conservée au frais.",
      "soil": "Sol fertile mais drainant, enrichi en matière organique ; en pot, choisir un contenant percé et un substrat aéré.",
      "hardiness": "Peu rustique face aux fortes gelées. En climat froid, cultiver en pot et hiverner à l'abri hors gel, ou protéger généreusement la souche.",
      "pruning": "Pincer les jeunes pousses pour favoriser la ramification ; rabattre légèrement au printemps après l'hiver pour relancer la végétation."
    },
    "sources": [
      {
        "title": "RHS – Salvia elegans",
        "url": "https://www.rhs.org.uk/plants/16364/salvia-elegans/details"
      },
      {
        "title": "NC State Extension – Salvia elegans",
        "url": "https://plants.ces.ncsu.edu/plants/salvia-elegans/"
      }
    ]
  },
  "aromatiques-012-mentha-piperita-chocolate": {
    summary: "Menthe chocolat (Mentha × piperita 'Chocolate') est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-013-mentha-spicata-var-crispa": {
    summary: "Menthe marocaine (Mentha spicata var. crispa) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-014-petroselinum-crispum": {
    summary: "Persil plat (Petroselinum crispum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-015-petroselinum-crispum-var-crispum": {
    summary: "Persil frisé (Petroselinum crispum var. crispum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-016-allium-schoenoprasum": {
    summary: "Ciboulette (Allium schoenoprasum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-017-allium-tuberosum": {
    summary: "Ciboule de Chine (Allium tuberosum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-018-coriandrum-sativum": {
    summary: "Coriandre (Coriandrum sativum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-019-anethum-graveolens": {
    summary: "Aneth (Anethum graveolens) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-020-foeniculum-vulgare": {
    summary: "Fenouil doux (Foeniculum vulgare) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-021-artemisia-dracunculus": {
    summary: "Estragon français (Artemisia dracunculus) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-022-allium-fistulosum": {
    summary: "Ciboule (Allium fistulosum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-024-origanum-majorana": {
    summary: "Marjolaine (Origanum majorana) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-025-satureja-hortensis": {
    summary: "Sarriette des jardins (Satureja hortensis) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-026-satureja-montana": {
    summary: "Sarriette vivace (Satureja montana) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-027-melissa-officinalis": {
    summary: "Mélisse (Melissa officinalis) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-028-aloysia-citrodora": {
    summary: "Verveine citronnelle (Aloysia citrodora) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-029-lavandula-angustifolia": {
    summary: "Lavande vraie (Lavandula angustifolia) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-030-lavandula-intermedia": {
    summary: "Lavandin (Lavandula × intermedia) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-031-hyssopus-officinalis": {
    summary: "Hysope (Hyssopus officinalis) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-032-laurus-nobilis": {
    summary: "Laurier-sauce (Laurus nobilis) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-033-borago-officinalis": {
    summary: "Bourrache (Borago officinalis) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-034-chamaemelum-nobile": {
    summary: "Camomille romaine (Chamaemelum nobile) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-035-matricaria-chamomilla": {
    summary: "Camomille allemande (Matricaria chamomilla) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-036-sanguisorba-minor": {
    summary: "Pimprenelle (Sanguisorba minor) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-037-agastache-foeniculum": {
    summary: "Agastache anisée (Agastache foeniculum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-038-perilla-frutescens": {
    summary: "Périlla (Perilla frutescens) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-039-armoracia-rusticana": {
    summary: "Raifort (Armoracia rusticana) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "aromatiques-040-allium-ursinum": {
    summary: "Ail des ours (Allium ursinum) est une plante aromatique dont les besoins dépendent de son origine. Une récolte régulière aide à maintenir une touffe ou une ramure productive ; ajuster l'eau au type de feuillage et de sol.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser après plantation et pendant les périodes sèches, en laissant le sol ressuyer entre deux apports. Les espèces méditerranéennes demandent un sol plus sec ; les menthes et plantes à feuilles tendres apprécient davantage de fraîcheur.",
          "soil": "Sol ordinaire à fertile, mais drainant. Adapter la richesse et l'humidité au type d'aromatique ; les plantes méditerranéennes préfèrent généralement un sol pauvre et très drainé.",
          "hardiness": "La rusticité dépend de l'espèce. Protéger les aromatiques gélives en pot et éviter l'humidité hivernale persistante pour les espèces méditerranéennes.",
          "pruning": "Récolter régulièrement les extrémités pour favoriser une croissance ramifiée. Éviter les tailles sévères dans le vieux bois des espèces qui repartent difficilement."
    },
    sources: [{"title":"RHS – Herbs: growing guide","url":"https://www.rhs.org.uk/herbs/growing-guide"}],
  },
  "rosiers-006-rosa-bonica": {
    summary: "Rosier 'Bonica' (Rosa 'Bonica') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-007-rosa-sally-holmes": {
    summary: "Rosier 'Sally Holmes' (Rosa 'Sally Holmes') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-008-rosa-new-dawn": {
    summary: "Rosier 'New Dawn' (Rosa 'New Dawn') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-009-rosa-mme-alfred-carrière": {
    summary: "Rosier 'Mme Alfred Carrière' (Rosa 'Mme Alfred Carrière') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-010-rosa-pierre-arditi": {
    summary: "Rosier 'Pierre Arditi' (Rosa 'Pierre Arditi') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-011-rosa-papa-meilland": {
    summary: "Rosier 'Papa Meilland' (Rosa 'Papa Meilland') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-012-rosa-eden-rose": {
    summary: "Rosier 'Eden Rose' (Rosa 'Eden Rose') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-013-rosa-westerland": {
    summary: "Rosier 'Westerland' (Rosa 'Westerland') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-014-rosa-leonardo-da-vinci": {
    summary: "Rosier 'Leonardo da Vinci' (Rosa 'Leonardo da Vinci') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-015-rosa-ballerina": {
    summary: "Rosier 'Ballerina' (Rosa 'Ballerina') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-016-rosa-félicité-et-perpétue": {
    summary: "Rosier 'Félicité et Perpétue' (Rosa 'Félicité et Perpétue') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-017-rosa-albertine": {
    summary: "Rosier 'Albertine' (Rosa 'Albertine') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-018-rosa-veilchenblau": {
    summary: "Rosier 'Veilchenblau' (Rosa 'Veilchenblau') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-019-rosa-ghislaine-de-féligonde": {
    summary: "Rosier 'Ghislaine de Féligonde' (Rosa 'Ghislaine de Féligonde') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-020-rosa-albéric-barbier": {
    summary: "Rosier 'Alberic Barbier' (Rosa 'Albéric Barbier') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-021-rosa-sombreuil": {
    summary: "Rosier 'Sombreuil' (Rosa 'Sombreuil') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-022-rosa-zéphirine-drouhin": {
    summary: "Rosier 'Zéphirine Drouhin' (Rosa 'Zéphirine Drouhin') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-023-rosa-madame-isaac-pereire": {
    summary: "Rosier 'Madame Isaac Pereire' (Rosa 'Madame Isaac Pereire') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-024-rosa-charles-de-mills": {
    summary: "Rosier 'Charles de Mills' (Rosa 'Charles de Mills') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-025-rosa-cardinal-de-richelieu": {
    summary: "Rosier 'Cardinal de Richelieu' (Rosa 'Cardinal de Richelieu') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-026-rosa-jacques-cartier": {
    summary: "Rosier 'Jacques Cartier' (Rosa 'Jacques Cartier') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-027-rosa-comte-de-chambord": {
    summary: "Rosier 'Comte de Chambord' (Rosa 'Comte de Chambord') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-028-rosa-reine-des-violettes": {
    summary: "Rosier 'Reine des Violettes' (Rosa 'Reine des Violettes') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-029-rosa-rose-de-rescht": {
    summary: "Rosier 'Rose de Rescht' (Rosa 'Rose de Rescht') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-030-rosa-ferdinand-pichard": {
    summary: "Rosier 'Ferdinand Pichard' (Rosa 'Ferdinand Pichard') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-031-rosa-paul-s-himalayan-musk": {
    summary: "Rosier 'Paul's Himalayan Musk' (Rosa 'Paul's Himalayan Musk') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-032-rosa-wedding-day": {
    summary: "Rosier 'Wedding Day' (Rosa 'Wedding Day') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-033-rosa-gloire-de-dijon": {
    summary: "Rosier 'Gloire de Dijon' (Rosa 'Gloire de Dijon') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-034-rosa-mme-hardy": {
    summary: "Rosier 'Mme Hardy' (Rosa 'Mme Hardy') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-035-rosa-stanwell-perpetual": {
    summary: "Rosier 'Stanwell Perpetual' (Rosa 'Stanwell Perpetual') est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-036-rosa-rugosa": {
    summary: "Rosier rugueux (Rosa rugosa) est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-037-rosa-spinosissima": {
    summary: "Rosier pimprenelle (Rosa spinosissima) est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-038-rosa-gallica": {
    summary: "Rosier de France (Rosa gallica) est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-039-rosa-moschata": {
    summary: "Rosier musqué (Rosa moschata) est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  },
  "rosiers-040-rosa-canina": {
    summary: "Rosier des chiens (Rosa canina) est un rosier de jardin. Prévoir une exposition ensoleillée, un sol profond et drainé, puis adapter la taille à son port et à son caractère remontant ou non.",
    care: {
          "exposure": "plein-soleil",
          "watering": "Arroser au pied lors de la plantation puis pendant les périodes sèches, surtout les deux premières années et en pot. Éviter de mouiller le feuillage et pailler le sol pour limiter l'évaporation.",
          "soil": "Sol profond, fertile et bien drainé, enrichi de matière organique mûre. Éviter les sols durablement détrempés et les plantations trop proches des racines concurrentes.",
          "hardiness": "La plupart des rosiers de jardin sont rustiques, mais la résistance varie selon le groupe et le cultivar. Protéger les sujets en pot lors des fortes gelées.",
          "pruning": "La période et l'intensité de taille dépendent du type de rosier. Pour les rosiers remontants, tailler généralement en fin d'hiver ; pour les rosiers non remontants et lianes, tailler après floraison en respectant leur mode de floraison."
    },
    sources: [{"title":"RHS – Roses: growing guide","url":"https://www.rhs.org.uk/plants/roses/growing-guide"}],
  }
};

const draftSheetIds = new Set(entries.slice(75).map((entry) => entry.id));

export const LIBRARY: LibrarySheet[] = entries.map((entry) => {
  const verified = verifiedSheets[entry.id];
  return {
    ...entry,
    status: draftSheetIds.has(entry.id) ? "a_verifier" : verified ? "verifiee" : "demo",
    summary: verified?.summary ?? "Fiche de catalogue : les conseils détaillés seront ajoutés après vérification botanique et horticole sur des sources fiables.",
    ...(verified?.care ? { care: verified.care } : {}),
    sources: verified?.sources ?? [],
  };
});

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function searchLibrary(q: string, category: LibraryCategory | "toutes") {
  const nq = norm(q.trim());
  return LIBRARY.filter(
    (s) =>
      (category === "toutes" || s.category === category) &&
      (!nq || [s.commonName, s.latinName, ...s.tags].some((v) => norm(v).includes(nq))),
  );
}