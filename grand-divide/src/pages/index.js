import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="A comprehensive guide to Aelaria - a D&D campaign setting">
      <HomepageHeader />
      <main>
        <div className="container" style={{padding: '4rem 0', maxWidth: '800px'}}>
          <div className="row">
            <div className="col" style={{textAlign: 'center'}}>
              <p style={{
                fontSize: '1.3rem',
                lineHeight: '1.8',
                fontStyle: 'italic',
                marginBottom: '2rem',
                color: 'var(--ifm-color-emphasis-700)'
              }}>
                "Time is a mistery. As we move through it, we are shaped by both the past and the future. And yet, we fear how it moves."
              </p>
              
              <div style={{
                textAlign: 'left',
                fontSize: '1.1rem',
                lineHeight: '1.8',
                marginBottom: '2rem'
              }}>
                <p>
                  Aelaria is a world of nations, gods, ancient powers, and unfinished
                  histories. The nations have known war, isolation, treaties, and uneasy
                  peace. In the current year, 1109, that peace is holding—but not without
                  strain.
                </p>
                <p>
                  The gods walk among mortals, though they no longer settle every dispute.
                  Old prohibitions remain in force. Relics awaken in forgotten places,
                  infrastructure fails without explanation, and some secrets are becoming
                  harder to keep buried.
                </p>
                <p style={{marginTop: '2rem', fontSize: '1.2rem', fontWeight: '500'}}>
                  You begin at a moment when the old protections are still standing,
                  but the world around them is changing.
                </p>
              </div>

              <div style={{
                borderTop: '2px solid var(--ifm-color-emphasis-300)',
                paddingTop: '2rem',
                marginTop: '3rem'
              }}>
                <p style={{fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--ifm-color-emphasis-600)'}}>
                  Explore Aelaria
                </p>
                <Link
                  className="button button--primary button--lg"
                  to="/docs/intro">
                  Explore the World
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
