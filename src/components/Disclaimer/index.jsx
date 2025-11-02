import React from "react";
import Container from "@UI/Container";
import ContainerFluid from "@UI/ContainerFluid";
import H2 from "@UI/Headings/H2";

const content = [
  {
    title: "1. Background",
    sections: [
      {
        subtitle: "1.1 These terms (Buyer Terms)",
        text: `set out the legal agreement between persons attending Pioneer Auctions auctions as buyers or potential buyers of items (You, Buyer) and Pioneer Auctions, a sole proprietorship registered in the Emirate of Dubai with the Department of Economic development, under licence number 601567 (Us, We, Our, Pioneer Auctions).`,
      },
      {
        subtitle: "1.2 Attendance and Agreement",
        text: `By attending one of Our auctions, online or in person, or by creating a Buyer account with Us, You agree to be bound by and to observe these Buyer Terms. If You are creating a Buyer account You will be required to confirm Your acceptance of these Buyer Terms as part of the account creation process. You may be required to accept these Buyer Terms by physical signature if You attend our auction in person.`,
      },
      {
        subtitle: "1.3 Changes to Terms",
        text: `We may make changes to these Buyer Terms from time to time. Any such changes will be effective from publication on Our website and mobile app. If You do not agree with such changes You must close Your account, if applicable, and not participate in any of Our auctions. You are advised to check the latest version of the Buyer Terms before participating in any of Our auctions.`,
      },
      {
        subtitle: "1.4 Auction Attendance",
        text: `You may attend Our auctions online (where You view lots via the internet and bid via the internet) or in person, where You physically attend our auction hall and bid by making a physical expression of Your bid. Where You attend an auction online the Online Buyer Terms set out below apply, as do the General Online Terms. The Online Buyer Terms and General Online Terms apply with respect to any and all websites and mobile applications. We may operate from time to time in connection with the operation of our auctions.`,
      },
      {
        subtitle: "1.5 Physical Auction Terms",
        text: `Where You attend an auction physically, the Physical Buyer Terms set out below apply.`,
      },
      {
        subtitle: "1.6 Auction Categories",
        text: `Our auctions are in one of the following categories: (i) Motor Vehicles; (ii) General Materials; (iii) Building & Construction. If You are attending a Motor Vehicle auction, the Motor Vehicle Buyer Terms set out below apply. If You are attending a General Materials or Building & Construction materials auction, the General Material Buyer Terms set out below apply.`,
      },
      {
        subtitle: "1.7 General Terms",
        text: `The General Buyer Terms and the General Legal Terms set out below apply regardless of the category of auction and Your mode of attendance.`,
      },
    ],
  },
  {
    title: "2. General Buyer Terms",
    sections: [
      {
        subtitle: "2.1.1 ",
        text: `You must create an account with Us (Buyer Account) and lodge the appropriate deposit before You are able to bid in an auction. You must be at least 18 years old to create a Buyer Account. You must provide all information We request from time to time as part of Our account creation process and ensure that You update Your information without delay if it becomes inaccurate.`,
      },
      {
        subtitle: "2.1.2 ",
        text: `You must be at least 18 years old to attend an auction as a Buyer.`,
      },
      {
        subtitle: "2.1.3 ",
        text: ` If You are under 18 years old and you make a bid or attempt to make a bid, we may disregard and void Your bid at the time of auction or subsequently, even if you have successfully created a Buyer Account.`,
      },
      {
        subtitle: "2.1.4 ",
        text: ` You agree to provide Us with all information We may reasonably request from time to time in order to verify Your age and identity.`,
      },
    ],
  },
];

const Disclaimer = () => {
  return (
    <ContainerFluid>
      <Container className="my-4">
        <H2 className="font-semibold text-2xl">List It – Disclaimer</H2>
        <div>
          {content?.map((section, index) => (
            <div key={index}>
              <H2 className="font-semibold font-Montserrat text-xl mt-2 mb-4">
                {section.title}
              </H2>
              {section.sections.map((subsection, subIndex) => (
                <div key={subIndex}>
                  <p className="font-Montserrat font-normal text-lg mb-4 ">
                    {subsection.subtitle} {subsection.text}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default Disclaimer;
