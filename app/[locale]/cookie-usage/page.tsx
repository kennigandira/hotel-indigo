import { PageParams } from '@/app/lib/types'

export default async function CookieUsagePage({ params }: PageParams) {
  const { locale } = await params

  return (
    <section className="py-[3rem] sm:py-[5rem]">
      <div className="container mx-auto font-primary font-light">
        <h1 className="uppercase text-primary text-[1.5rem] sm:text-[2.5rem] mb-[30px]">
          Cookie Usage Policy
        </h1>

        <div className="text-[.9rem]">
          <p className="mb-[15px] font-semibold">What we collect</p>

          <p className="mb-[15px]">We may collect the following information:</p>

          <ul className="list-decimal ml-[40px] mb-[15px]">
            <li>name and job title</li>
            <li>contact information including email address</li>
            <li>demographic information such as postcode, preferences and interests</li>
            <li>other information relevant to customer surveys and/or offers</li>
          </ul>

          <p className="mb-[15px] font-semibold">What we do with the information we gather</p>

          <p className="mb-[15px]">
            We require this information to understand your needs and provide you with a better
            service, and in particular for the following reasons:
          </p>

          <ul className="list-decimal ml-[40px] mb-[15px]">
            <li>Internal record keeping</li>
            <li>We may use the information to improve our products and services.</li>
            <li>
              We may periodically send promotional emails about new products, special offers or
              other information which we think you may find interesting using the email address
              which you have provided.
            </li>
            <li>
              From time to time, we may also use your information to contact you for market
              research purposes. We may contact you by email, phone, fax or mail.
            </li>
            <li>We may use the information to customise the website according to your interests.</li>
          </ul>

          <p className="mb-[15px] font-semibold">Security</p>

          <p className="mb-[15px]">
            We are committed to ensuring that your information is secure. In order to prevent
            unauthorised access or disclosure, we have put in place suitable physical, electronic
            and managerial procedures to safeguard and secure the information we collect online.
          </p>

          <p className="mb-[15px] font-semibold">Links to other websites</p>

          <p className="mb-[15px]">
            Our website may contain links to other websites of interest. However, once you have
            used these links to leave our site, you should note that we do not have any control
            over that other website. Therefore, we cannot be responsible for the protection and
            privacy of any information which you provide whilst visiting such sites and such sites
            are not governed by this privacy statement. You should exercise caution and look at the
            privacy statement applicable to the website in question.
          </p>

          <p className="mb-[15px] font-semibold">Controlling your personal information</p>

          <p className="mb-[15px]">
            You may choose to restrict the collection or use of your personal information in the
            following ways:
          </p>

          <p className="mb-[15px]">
            Whenever you are asked to fill in a form on the website, look for the box that you can
            click to indicate that you do not want the information to be used by anybody for direct
            marketing purposes
          </p>

          <p className="mb-[15px]">
            If you have previously agreed to us using your personal information for direct marketing
            purposes, you may change your mind at any time by writing to us from contat email here.
          </p>

          <p className="mb-[15px]">
            We will not sell, distribute or lease your personal information to third parties unless
            we have your permission or are required by law to do so.
          </p>

          <p className="mb-[15px]">
            We may use your personal information to send you promotional information about third
            parties which we think you may find interesting if you tell us that you wish this to
            happen.
          </p>

          <p className="mb-[15px]">
            You may request details of personal information which we hold about you under the Data
            Protection Act 1998. A small fee will be payable. If you would like a copy of the
            information held on you please write to Hotel Indigo Bali Seminyak Beach JI.Camplung
            Tanduk No. 10 Seminyak, Bali Indonesia.
          </p>
        </div>
      </div>
    </section>
  )
}
