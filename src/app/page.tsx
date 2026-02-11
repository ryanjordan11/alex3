import { Heading, Text, Column, Schema, Meta, Line, Row } from "@once-ui-system/core";
import { home, person, baseURL } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${home.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth gap="l" align="center">
        <Row
          background="brand-alpha-weak"
          border="brand-alpha-medium"
          radius="full"
          paddingX="12"
          paddingY="4"
        >
          <Text variant="label-default-s" onBackground="brand-strong">
            TREASURES HUNTS LTD
          </Text>
        </Row>
        <Heading wrap="balance" variant="display-strong-l" align="center">
          Digital Applications & Software Platforms
        </Heading>
        <Text wrap="balance" variant="heading-default-xl" onBackground="neutral-weak" align="center">
          Innovative mobile apps and online tools designed for modern users worldwide.
        </Text>
      </Column>

      <Line />

      <Column fillWidth gap="m">
        <Row fillWidth horizontal="between" vertical="start" s={{ direction: "column" }} gap="l">
          <Column flex={2} gap="m">
            <Heading as="h2" variant="display-strong-xs">
              About Us
            </Heading>
            <Text variant="body-default-l">
              TREASURES HUNTS LTD is a UK-registered digital technology company focused on
              developing and distributing mobile applications and web-based software platforms.
            </Text>
            <Text variant="body-default-l">
              We build and operate proprietary digital products that are delivered electronically
              to customers across the globe.
            </Text>
          </Column>
          <Column
            flex={1}
            border="neutral-alpha-weak"
            background="neutral-alpha-weak"
            radius="l"
            padding="l"
            gap="4"
          >
            <Text variant="heading-default-s">Registered Office</Text>
            <Text variant="body-default-l">71–75 Shelton Street</Text>
            <Text variant="body-default-l">Covent Garden</Text>
            <Text variant="body-default-l">London</Text>
            <Text variant="body-default-l">WC2H 9JQ</Text>
            <Text variant="body-default-l">United Kingdom</Text>
          </Column>
        </Row>
      </Column>

      <Line />

      <Column fillWidth gap="m">
        <Heading as="h2" variant="display-strong-xs">
          What We Offer
        </Heading>
        <Text variant="body-default-l">We provide digital products including:</Text>
        <Column as="ul" gap="4">
          <Text as="li" variant="body-default-l">
            Mobile applications (iOS & Android)
          </Text>
          <Text as="li" variant="body-default-l">
            Web-based platforms
          </Text>
          <Text as="li" variant="body-default-l">
            Subscription software services
          </Text>
          <Text as="li" variant="body-default-l">
            Premium digital features & upgrades
          </Text>
          <Text as="li" variant="body-default-l">
            Licensed digital tools
          </Text>
        </Column>
        <Text variant="body-default-l">
          All products are delivered electronically. No physical goods are sold.
        </Text>
      </Column>

      <Line />

      <Column fillWidth gap="m">
        <Heading as="h2" variant="display-strong-xs">
          How It Works
        </Heading>
        <Column gap="8">
          <Row gap="12" vertical="start">
            <Text variant="heading-default-s" onBackground="neutral-weak">
              01
            </Text>
            <Text variant="body-default-l">
              Customers purchase access to our applications or software services through secure
              online checkout.
            </Text>
          </Row>
          <Row gap="12" vertical="start">
            <Text variant="heading-default-s" onBackground="neutral-weak">
              02
            </Text>
            <Text variant="body-default-l">
              After purchase, access is granted instantly via download or account activation.
            </Text>
          </Row>
          <Row gap="12" vertical="start">
            <Text variant="heading-default-s" onBackground="neutral-weak">
              03
            </Text>
            <Text variant="body-default-l">Payments are processed securely through Stripe.</Text>
          </Row>
        </Column>
      </Column>

      <Line />

      <Column fillWidth gap="m">
        <Heading as="h2" variant="display-strong-xs">
          Our Mission
        </Heading>
        <Text variant="body-default-l">
          Our goal is to create practical, engaging digital experiences that provide value,
          convenience, and innovation for users around the world.
        </Text>
        <Text variant="body-default-l">
          We focus on usability, performance, and long-term product development.
        </Text>
      </Column>
    </Column>
  );
}
