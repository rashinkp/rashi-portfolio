import { Heading } from '@astryxdesign/core/Heading'
import { VStack } from '@astryxdesign/core/Stack'
import { Grid, GridSpan } from '@astryxdesign/core/Grid'
import { useMediaQuery } from '@astryxdesign/core/hooks'
import { Text } from '@astryxdesign/core/Text'
import { List, ListItem } from '@astryxdesign/core/List'

const contributions = [
  'Build and maintain recruitment SaaS workflows across React interfaces, TypeScript/Node.js APIs and MySQL.',
  'Develop AI-powered résumé and candidate workflows, including MCP integrations with scoped access and approval flows.',
  'Integrate Google and Microsoft calendars through OAuth and external messaging services.',
  'Build business workflows, dashboards, billing and multilingual interfaces.',
  'Improve system reliability and performance through testing, efficient API/database operations and deployment practices.',
]

export function ExperienceSection() {
  const stacked = useMediaQuery('(max-width: 899px)')
  return (
    <VStack as="section" id="experience" gap={5} hAlign="start" maxWidth={stacked ? 408 : 800} paddingInline={stacked ? 2 : 0} paddingBlock={stacked ? 6 : 8} className="w-full min-w-0 self-center" data-reveal="experience">
      <Heading level={2} className="text-lg! sm:text-2xl! text-(--color-text-green)!">Experience</Heading>
      <Grid columns={stacked ? 1 : 3} gap={stacked ? 3 : 8} width="100%" align="start">
        <VStack gap={1} hAlign="start" width="100%">
          <Heading level={3} id="offrolls-experience">Offrolls</Heading>
          <VStack gap={0} hAlign="start">
            <Text weight="bold">Full-stack Developer</Text>
            <Text color="secondary">Jan 2026 — Present</Text>
          </VStack>
        </VStack>
        <GridSpan columns={stacked ? 1 : 2}>
          <List listStyle="disc" density="compact" aria-labelledby="offrolls-experience" className="w-full">
            {contributions.map(contribution => (
              <ListItem key={contribution} className="py-0!" label={<Text textWrap="pretty" className="leading-snug!">{contribution}</Text>} />
            ))}
          </List>
        </GridSpan>
      </Grid>
    </VStack>
  )
}
