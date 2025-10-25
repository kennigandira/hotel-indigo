import { AwardYear } from '@/app/lib/types'

interface AwardsSectionProps {
  awardsData: AwardYear[]
}

export default function AwardsSection({ awardsData }: AwardsSectionProps) {
  return (
    <section className="py-[3rem] sm:py-[5rem]">
      <div className="container mx-auto font-primary font-light">
        <h1 className="uppercase text-primary text-[1.5rem] sm:text-[2.8rem] mb-[30px]">
          Awards
        </h1>

        {awardsData.map((yearData) => (
          <div key={yearData.year} id="item" className="mb-[20px]">
            <h2 className="text-primary text-[1.2rem] sm:text-[2.2rem] mb-[20px]">
              {yearData.year}
            </h2>

            <ul className="list-disc pl-[20px] text-[.9rem] mb-[20px]">
              {yearData.awards.map((award, index) => (
                <li key={index}>
                  {award.title}{' '}
                  {award.organization && (
                    <>
                      {award.link ? (
                        <a
                          href={award.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-secondary transition-all duration-300 hover:text-primary"
                        >
                          - {award.organization}
                        </a>
                      ) : (
                        <span>- {award.organization}</span>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>

            {yearData.disclaimer && (
              <div className="italic text-[.9rem]">
                <p>{yearData.disclaimer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
