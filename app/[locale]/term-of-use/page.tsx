import HeroImage from '@/app/components/HeroImage';
import { PageParams } from '@/app/lib/types';

export default async function TermOfUsePage({ params }: PageParams) {
  const { locale } = await params;

  return (
    <>
      <HeroImage subtitle="HOTEL INDIGO BALI SEMINYAK BEACH" title="ABOUT US & OUR NEIGHBORHOOD" />
      <section className="py-12 sm:py-20">
        <div className="container mx-auto font-primary font-light">
          <h1 className="uppercase text-primary text-[1.5rem] sm:text-[2.5rem] mb-[30px]">
            Term of Use
          </h1>

          <div className="text-[.9rem]">
            <p className="mb-[15px]">
              Use of this website is subject to the following terms of use. By using the website you
              agree to be bound by the terms.
            </p>

            <p className="mb-[15px]">
              This website is owned and operated by PT Bali Perkasa Sukses JI.Camplung Tanduk
            </p>

            <p className="mb-[15px] font-semibold">No. 10 Seminyak, Bali</p>

            <p className="mb-[15px] font-semibold">Denpasar</p>

            <p className="mb-[15px]">
              The rights in the design, pictures, logos, photographs and content of this web site
              are owned by or licensed to Hotel Indigo Bali Seminyak Beach. They are protected by
              copyright, trademarks and other intellectual property rights. You may not copy,
              reproduce, modify, distribute, republish, display, post or transmit any part of this
              web site, except where expressly granted. You may view or print individual pages only
              for your own personal use.
            </p>

            <p className="mb-[15px]">
              You agree and acknowledge that the information and views contained anywhere on the
              website shall not in any way constitute professional advice relevant to your specific
              requirements and that any advice or information you may receive through the website is
              in no way a substitute for professional advice tailored to your specific needs. You
              agree to indemnify, defend and hold harmless Hotel Indigo Bali Seminyak Beach against
              any and all losses, liabilities, damages, expenses or costs incurred or suffered and
              any claim or legal proceedings brought or threatened arising out of your use of the
              website.
            </p>

            <p className="mb-[15px]">
              Any details that you provide to us which enables us to identify you are held and
              processed in accordance with our privacy policy.
            </p>

            <p className="mb-[15px]">
              Hotel Indigo Bali Seminyak Beach is not liable for any damages or losses resulting
              from your inability to use this website. Hotel Indigo Bali Seminyak Beach cannot
              promise that the website will be uninterrupted or entirely error free. The website is
              provided on an &quot;as available&quot; basis.
            </p>

            <p className="mb-[15px]">
              Hotel Indigo Bali Seminyak Beach will not be responsible to you if we are unable to
              provide the website for any reason beyond our control.
            </p>

            <p className="mb-[15px]">
              The website may contain links to other websites not owned or operated by us. Hotel
              Indigo Bali Seminyak Beach makes no representation or warranty as to the accuracy,
              completeness or authenticity of the information or opinions contained in these
              websites and any link to another website shall in no way be construed as an
              endorsement of the web site by Hotel Indigo Bali Seminyak Beach. Links are provided
              for convenience only.
            </p>

            <p className="mb-[15px]">
              Hotel Indigo Bali Seminyak Beach may change the website or these terms at any time. If
              you use the website after such changes you will be bound by the new terms. These terms
              and your use of this website are governed by and construed in accordance with the laws
              of Indonesia and any disputes will be decided only by the Courts of Indonesia.
            </p>

            <p className="mb-[15px]">
              Your statutory rights are not affected by these terms and conditions. <br />©
              Copyright 2019 Hotel Indigo Bali Seminyak Beach
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
