import React from "react";
import { Container, TopicCard, Icon, Title, Description, Explore } from "./style";

const cards = [
  {
    id: 1,
    icon: "🔢",
    title: "Raqamlar",
    description: "Raqamlar, amallar va ketma-ketliklar",
  },
  {
    id: 2,
    icon: "=",
    title: "Tenglama",
    description: "Turli xil tenglamalarni yeching",
  },
  {
    id: 3,
    icon: "𝑥²",
    title: "Algebra",
    description: "Ifodalar, tengsizliklar va o'zgaruvchilar",
  },
  {
    id: 4,
    icon: "📐",
    title: "Geometriya",
    description: "Shakllar, burchaklar va geometrik tushunchalar.",
  },
  {
    id: 5,
    icon: "ƒ(x)",
    title: "Funksiyalar",
    description: "Funksiyalar va ularning xossalarini o‘rganing.",
  },
  {
    id: 6,
    icon: "∑",
    title: "Ehtimollik",
    description: "Ehtimollik va statistikani o'rganing",
  }

];
export const Topics = () => {
  return <Container>
    {
      cards.map((val) => (
        <TopicCard key={val.id}>
          <div>
            <Icon>{val.icon}</Icon>
            <Title>{val.title}</Title>
            <Description>{val.description}</Description>
          </div>
          <Explore>Mavzuni o'rganing <span>→</span></Explore>
        </TopicCard>
      ))
    }
  </Container>
}

export default Topics