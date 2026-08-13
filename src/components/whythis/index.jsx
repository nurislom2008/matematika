import React from "react";

import {
    Section,
    Container,
    Header,
    Title,
    Highlight,
    Subtitle,
    Line,
    Cards,
    Card,
    IconWrapper,
    CardTitle,
    Description,
    MoreButton,
    BottomBanner,
    BannerContent,
    BannerTitle,
    BannerText,
    BannerButton
} from "./stytle";

const features = [
    {
        id: 1,
        icon: "🎓",
        title: "Interaktiv o‘qitish",
        description:
            "Murakkab matematik mavzularni interaktiv darslar va tushunarli misollar orqali oson o‘rganing.",
    },
    {
        id: 2,
        icon: "🎯",
        title: "Amaliy mashqlar",
        description:
            "Turli darajadagi mashqlar bilan bilimingizni mustahkamlang va ko‘nikmalaringizni rivojlantiring.",
    },
    {
        id: 3,
        icon: "📊",
        title: "Natijalarni kuzatish",
        description:
            "O‘z yutuqlaringizni kuzatib boring, kuchli va zaif tomonlaringizni aniqlang va maqsadlaringizga erishing.",
    },
];

const WhyMathMaster = () => {
    return (
        <Section>
            <Container>

                <Header>
                    <Title>
                        Nega <Highlight>MathMaster?</Highlight>
                    </Title>

                    <Subtitle>
                        Matematikani o‘rganish va tushunish uchun
                        <br />
                        sizga kerak bo‘lgan barcha imkoniyatlar
                    </Subtitle>

                    <Line />
                </Header>

                <Cards>
                    {features.map((feature) => (
                        <Card key={feature.id}>

                            <IconWrapper>
                                {feature.icon}
                            </IconWrapper>

                            <CardTitle>
                                {feature.title}
                            </CardTitle>

                            <Description>
                                {feature.description}
                            </Description>

                            <MoreButton>
                                Batafsil
                                <span>→</span>
                            </MoreButton>

                        </Card>
                    ))}
                </Cards>

                <BottomBanner>

                    <BannerContent>
                        <BannerTitle>
                            Allaqachon minglab talabalar bilan
                            birga bo‘ling!
                        </BannerTitle>

                        <BannerText>
                            MathMaster platformasida bilim oling,
                            mashq qiling va natijangizni yaxshilang.
                        </BannerText>
                    </BannerContent>

                    <BannerButton>
                        Hoziroq boshlang
                        <span>→</span>
                    </BannerButton>

                </BottomBanner>

            </Container>
        </Section>
    );
};

export default WhyMathMaster;