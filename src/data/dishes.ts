import costelaMandioca from "@/assets/images/costela-mandioca.png";
import galinhaCaipira from "@/assets/images/galinha-caipira.png";
import poster from "@/assets/images/restaurant-poster.png";

export interface Dish {
  name: string;
  detail: string;
  image: string;
  label: string;
}

export const DISHES: readonly Dish[] = [
  {
    name: "Costela com mandioca",
    detail: "O encontro perfeito de dois clássicos da nossa cozinha.",
    image: costelaMandioca,
    label: "SABOR DE TRADIÇÃO",
  },
  {
    name: "Galinha caipira",
    detail: "Tempero brasileiro e aquele gostinho de comida de casa.",
    image: galinhaCaipira,
    label: "COMIDA QUE ABRAÇA",
  },
  {
    name: "Self-service brasileiro",
    detail: "Monte seu prato e descubra o seu sabor favorito.",
    image: poster,
    label: "DO SEU JEITO",
  },
];
