import { Column, Heading, Line, Meta, Schema, Text } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

const title = "Company Information – TREASURES HUNTS LTD";
const description =
  "Official company information, products, payments, and Stripe verification details for TREASURES HUNTS LTD.";

export async function generateMetadata() {
  return Meta.generate({
    title,
    description,
    baseURL: baseURL,
    path: "/company",
  });
}

export default function CompanyPage() {
  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/company"
        title={title}
        description={description}
        author={{
          name: person.name,
          url: `${baseURL}/company`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Column fillWidth gap="s">
        <Heading as="h1" variant="display-strong-m">
          TREASURES HUNTS LTD
        </Heading>
        <Text variant="heading-default-m">Registered in the United Kingdom</Text>
        <Text variant="body-default-l">Registered Office:</Text>
        <Text variant="body-default-l">71–75 Shelton Street</Text>
        <Text variant="body-default-l">Covent Garden</Text>
        <Text variant="body-default-l">London</Text>
        <Text variant="body-default-l">WC2H 9JQ</Text>
        <Text variant="body-default-l">United Kingdom</Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          About the Company
        </Heading>
        <Text variant="body-default-l">
          TREASURES HUNTS LTD is a UK-registered digital products company that develops and sells
          mobile applications and online software tools.
        </Text>
        <Text variant="body-default-l">
          We provide downloadable apps, subscription access to digital platforms, and premium
          software features.
        </Text>
        <Text variant="body-default-l">All products are delivered digitally. No physical goods are sold.</Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          Products & Services
        </Heading>
        <Text variant="body-default-l">We sell:</Text>
        <Column gap="4">
          <Text variant="body-default-l">• Mobile Applications (iOS & Android)</Text>
          <Text variant="body-default-l">• Web-Based Software Platforms</Text>
          <Text variant="body-default-l">• Digital Subscriptions</Text>
          <Text variant="body-default-l">• Premium App Features</Text>
          <Text variant="body-default-l">• Software Licenses</Text>
        </Column>
        <Text variant="body-default-l">
          Products are delivered electronically via download or account activation.
        </Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          Payments
        </Heading>
        <Text variant="body-default-l">Payments are processed securely via Stripe.</Text>
        <Text variant="body-default-l">Billing descriptor: TREASURES HUNTS LTD</Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          Company Representative
        </Heading>
        <Text variant="body-default-l">Aleksandra Jejinic Kerecki</Text>
        <Text variant="body-default-l">Account Representative & Executive</Text>
        <Text variant="body-default-l">Business Contact Email: treasureshuntsforyou@gmail.com</Text>
        <Text variant="body-default-l">Support Phone: +971 55 978 3637</Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          Customer Support
        </Heading>
        <Text variant="body-default-l">For product, billing, or technical inquiries:</Text>
        <Text variant="body-default-l">Email: treasureshuntsforyou@gmail.com</Text>
        <Text variant="body-default-l">Phone: +971 55 978 3637</Text>
      </Column>

      <Line />

      <Column fillWidth gap="s">
        <Heading as="h2" variant="display-strong-xs">
          Stripe Verification
        </Heading>
        <Text variant="body-default-l">Updated website URL:</Text>
        <Text variant="body-default-l">https://aleksandraj.vercel.app</Text>
        <Text variant="body-default-l">Additional verification info:</Text>
        <Text variant="body-default-l">
          “This website represents TREASURES HUNTS LTD, a UK registered digital applications
          company. All products sold are digital mobile applications and software subscriptions
          delivered electronically.”
        </Text>
        <Text variant="body-default-l">Products sold:</Text>
        <Text variant="body-default-l">
          “Digital mobile applications, online software platforms, subscription services, and
          premium app features.”
        </Text>
      </Column>
    </Column>
  );
}
