'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Users, Home, BookOpen, Briefcase } from 'lucide-react'
import { useState } from 'react'

const PROGRAMS = [
  {
    title: "Surrender Program",
    slug: "surrender-program",
    category: "Long-Term Residential",
    description: "A 6-9 month peer-driven recovery program",
    icon: Home,
    fullDescription: "Based on our original flagship model, the Surrender Program is a 6-9 month voluntary self-help social model recovery program. Participants of this program are immersed in a community of peers who together learn life skills and guide one another through the twelve steps. This program is 100% free and does not accept insurance of any kind.",
    details: [
      "Onsite IOP Services",
      "Residential living (no cost to client)",
      "Daily recovery oriented classes",
      "Weekly behavioral modification programming",
      "Weekly career education programming",
      "Peer and staff accountability",
      "Daily on property and off property 12 step meeting attendance",
      "Three daily meals provided",
      "Weekly random substance screening",
      "Onsite Primary Care offered through partner house call and telehealth physicians",
      "Cell Phones, vehicles, and employment are prohibited in this phase, so that clients can focus on recovery"
    import { getPrograms } from '@/lib/cms'
    import { ProgramView } from '@/components/programs/ProgramView'

    export const revalidate = 60

    export default async function Programs() {
      const programs = await getPrograms()
      return <ProgramView programs={programs} />
    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Moving Mountains Ministry Section */}
          {selectedProgram === 2 && (
            <div className="mt-8 bg-gradient-to-br from-green-50 to-white rounded-lg p-6">
              <div className="flex items-center justify-center mb-6">
                <Image
                  src="/programs/movingmountains-logo.png"
                  alt="Moving Mountains Ministry Logo"
                  width={250}
                  height={250}
                  className="object-contain"
                />
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">The MOOOOVEEEE-ment: Our Story</h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    In the darkest days of the COVID-19 pandemic, when traditional recovery meetings had shuttered and isolation was rampant, a glimmer of hope emerged in an unlikely place—a warehouse in South Louisville. It was there, in 2020, that Gary Morris, a man in early recovery and one of the founding board members of A Vision For You Inc., found both sobriety and a renewed relationship with God.
                  </p>
                  <p>
                    Gary had been gathering and volunteering with men for worship services and 12-step meetings in the only place open and large enough to allow for safe, socially-distanced gatherings. It was during this season of adversity that Gary felt called to name a new A.A. meeting inspired by his growing faith—"Moving Mountains."
                  </p>
                  <p className="font-semibold text-brand-green">
                    The name drew from the biblical promise that faith, even as small as a mustard seed, can move mountains.
                  </p>
                  <p>
                    The meeting quickly developed a strong sense of community and identity. Participants would often shout "MOOOOVE!" in unison, a playful yet passionate affirmation of the spiritual breakthroughs they were experiencing together.
                  </p>
                  <p>
                    That small weekly class has since evolved into a full-fledged ministry—Moving Mountains Ministry—representing the spiritual arm of A Vision For You Inc., honoring Gary Morris's early vision and leadership.
                  </p>
                  <p className="text-lg font-bold text-brand-purple mt-6">
                    Transforming Lives Through Faith and Recovery
                  </p>
                  <p>
                    At its core, Moving Mountains Ministry bridges the gap between clinical addiction treatment and spiritual transformation. It stands as a testament to how faith-based initiatives can complement traditional models of recovery, bringing holistic healing to individuals who have been marginalized, criminalized, and cast aside.
                  </p>
                  <p className="italic text-gray-600">
                    And it all began with one man's surrender to God in a warehouse during a global crisis.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-4 flex-wrap">
            <Link href="/login?callbackUrl=/assessment" className="bg-brand-purple text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-800 transition">
              Start Application
            </Link>
            <a href="tel:(502)749-6344" className="bg-white text-brand-purple border-2 border-brand-purple px-8 py-3 rounded-lg font-bold hover:bg-purple-50 transition">
              Call for Info
            </a>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-brand-purple to-purple-900 text-white py-12 mt-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Take the Next Step?</h2>
          <p className="text-purple-100 mb-6">Contact us today to learn more about how we can support your recovery journey.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login?callbackUrl=/assessment" className="bg-brand-green text-brand-purple px-8 py-3 rounded-lg font-bold hover:bg-green-400 transition">
              Begin Your Journey
            </Link>
            <Link href="/donate" className="bg-white text-brand-purple px-8 py-3 rounded-lg font-bold hover:bg-purple-50 transition">
              Support Our Mission
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
