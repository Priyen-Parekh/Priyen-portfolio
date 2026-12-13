import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { meta } from '@/lib/meta'
import { profile } from '@/content/profile'
import { Socials, Contact } from '@/components/Common'
import { Related } from '@/components/Inner'
export const metadata = meta(
  'About Priyen Parekh',
  'My path from machine learning and manufacturing operations to applied AI research at SMU in Dallas.',
  '/about',
)
export default function About() {
  return (
    <>
      <div className="wrap page">
        <section className="bio">
          <div>
            <span className="eyebrow">About me</span>
            <h1>Research. Engineer. Deploy.</h1>
            <p className="lead">
              I’m {profile.name}, an AI and machine learning engineer based in Dallas. I like
              working on problems where an answer can sound right and still be wrong.
            </p>
            <Socials />
          </div>
          <div className="bio-photo">
            <Image
              width={1312}
              height={1199}
              src="/priyen-parekh.jpeg"
              alt="Priyen Parekh"
              preload
            />
          </div>
        </section>
        <section className="profile-row">
          <h2>How I work</h2>
          <div className="narrative">
            <p>
              At Maxgen, I learned how much of a model’s behavior depends on what happens before
              training. I worked on predictive models and automated the preparation of data that fed
              them.
            </p>
            <p>
              Then I moved closer to the people using the software. At Shreeji Polymers, I worked on
              inventory reporting, built dashboards and coordinated deliveries. At SMU’s IT desk, I
              helped staff get back to work and documented fixes for the next person on shift.
            </p>
            <p>
              That experience shapes how I build AI systems. In{' '}
              <Link href="/projects/reno">Reno</Link>, the language model can choose a calculation,
              while Python computes the result. In <Link href="/research/l3cv">L3CV</Link>, we
              separated two questions. Does the cited case exist? Does it support the claim?
            </p>
            <p>
              During my graduate work at Southern Methodist University, I also studied how much a
              written narrative can tell us about personality. The{' '}
              <Link href="/research/facet">FACET</Link> results varied widely across traits. That
              difference is one reason I want to see a model’s performance broken down before I
              decide how to use it.
            </p>
            <Link className="text-link" href="/experience">
              Explore my experience <ArrowRight size={17} />
            </Link>
          </div>
        </section>
        <Related
          links={[
            ['/education', 'Education'],
            ['/credentials', 'Certifications & courses'],
            ['/skills', 'Technical skills'],
            ['/resume', 'Résumé'],
          ]}
        />
      </div>
      <Contact />
    </>
  )
}
