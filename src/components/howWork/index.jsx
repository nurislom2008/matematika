import React from "react";
import {
  Section,
  Container,
  Header,
  Title,
  Highlight,
  Subtitle,
  Line,
  Steps,
  StepCard,
  Number,
  IconWrapper,
  StepTitle,
  Description,
  Arrow,
  BottomBanner,
  BannerIcon,
  BannerContent,
  BannerTitle,
  BannerText,
  BannerButton,
} from "./style";

const steps = [
  {
    id: 1,
    title: "Mavzuni tanlang",
    description:
      "Qiziqtirgan matematik mavzuni tanlang va interaktiv darslar bilan o‘rganishni boshlang.",
    icon: "📖",
  },
  {
    id: 2,
    title: "Testlarni bajaring",
    description:
      "Bilimingizni mustahkamlash uchun mashqlar va testlarni bajaring hamda o‘z natijangizni tekshirib boring.",
    icon: "📝",
  },
  {
    id: 3,
    title: "Natijani kuzating",
    description:
      "Yutuqlaringizni kuzatib boring, kuchli va zaif tomonlaringizni aniqlang va rivojlaning.",
    icon: "📈",
  },
];

const HowItWorks = () => {
  return (
    <Section>
      <Container>

        {/* HEADER */}
        <Header>
          <Title>
            Qanday <Highlight>ishlaydi?</Highlight>
          </Title>

          <Subtitle>
            MathMaster bilan o‘rganish juda oson
          </Subtitle>

          <Line />
        </Header>

        {/* STEPS */}
        <Steps>
          {steps.map((step, index) => (
            <div className="step-wrapper" key={step.id}>

              <StepCard>
                <Number>
                  0{step.id}
                </Number>

                <IconWrapper>
                  {step.icon}
                </IconWrapper>

                <StepTitle>
                  {step.title}
                </StepTitle>

                <Description>
                  {step.description}
                </Description>

                <div className="bottom-line" />
              </StepCard>

              {/* ARROW */}
              {index < steps.length - 1 && (
                <Arrow>
                  →
                </Arrow>
              )}

            </div>
          ))}
        </Steps>

        {/* BOTTOM CTA */}
        <BottomBanner>

          <BannerIcon>
            🎓
          </BannerIcon>

          <BannerContent>
            <BannerTitle>
              O‘rganish oddiy, natija ajoyib!
            </BannerTitle>

            <BannerText>
              MathMaster sizning matematik bilimlaringizni
              yangi bosqichga olib chiqadi.
            </BannerText>
          </BannerContent>

          <BannerButton>
            Hozir boshlang
            <span>→</span>
          </BannerButton>

        </BottomBanner>

      </Container>
    </Section>
  );
};

export default HowItWorks;