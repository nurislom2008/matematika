import {
  Section,
  Container,
  Content,
  Title,
  Description,
  Button,
  MathSymbol,
} from "./style";

const CTA = () => {
  return (
    <Section>
      <Container>

        <Content>
          <Title>
            Matematikani o‘rganishga
            <br />
            <span>tayyormisiz?</span>
          </Title>

          <Description>
            Bilimingizni sinab ko‘ring va matematikadagi
            <br />
            rivojlanishingizni bugundan boshlang.
          </Description>

          <Button>
            Boshlash
            <span>→</span>
          </Button>
        </Content>

        <MathSymbol className="symbol symbol1">
          ∑
        </MathSymbol>

        <MathSymbol className="symbol symbol2">
          π
        </MathSymbol>

        <MathSymbol className="symbol symbol3">
          √
        </MathSymbol>

        <MathSymbol className="symbol symbol4">
          x²
        </MathSymbol>

        <MathSymbol className="symbol symbol5">
          ∞
        </MathSymbol>

      </Container>
    </Section>
  );
};

export default CTA;