import React, { useEffect, useState } from "react";
import { languageState } from "@store/translationSlice";
import { H1, H2, ContainerFluid, Container, HeaderHelmet,Loader } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { fetchStaticContent } from "@store/staticContentSlice";
const FAQ = () => {
  const dispatch = useDispatch();
  const mainCategories = [];
  const lang = useSelector(languageState);
  const [openSections, setOpenSections] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("My Account");
  const status = useSelector((state) => state?.staticContent?.status);

  const StaticData = useSelector(
    (state) => state?.staticContent?.StaticContentData
  );
  const StaticDataObject = StaticData[0];
  console.log("Static Data", StaticDataObject);
  const MainCategoriesList = StaticDataObject?.childContent;
  MainCategoriesList?.forEach((obj) => {
    mainCategories.push({
      arabic: obj.webArabic,
      english: obj.webEnglish,
    });
  });
  const categoryType = [];
  MainCategoriesList?.map((items) => categoryType.push(items?.type));
  const prepareFAQData = (categoryType) => {
    const categoryList = MainCategoriesList?.find(
      (item) => item?.type?.toLowerCase() === categoryType
    );
    return categoryList?.childContent?.map((question) => {
      const questionText = {
        en: question.webEnglish,
        ar: question.webArabic,
      };

      const answerText = {
        en: question.childContent[0]?.webEnglish || "",
        ar: question.childContent[0]?.webArabic || "",
      };

      return {
        question: questionText,
        answer: answerText,
      };
    });
  };
  // Set default category to the first English value
  useEffect(() => {
    dispatch(fetchStaticContent("faqs"));
  }, []);
  const toggleAccordion = (sectionId) => {
    setOpenSections((prevOpenSections) => {
      if (prevOpenSections.includes(sectionId)) {
        return prevOpenSections.filter((id) => id !== sectionId);
      } else {
        return [...prevOpenSections, sectionId];
      }
    });
  };

  const handleCategoryClick = (selected) => {
    setSelectedCategory(selected?.english);
    setOpenSections([]);
  };

  const isSectionOpen = (sectionId) => {
    return openSections.includes(sectionId);
  };

  // Function to get FAQ data based on the selected category
  const getFAQData = () => {
    // Based on selectedCategory, return relevant FAQ data
    switch (selectedCategory) {
      case mainCategories[0]?.english:
        return prepareFAQData("my_account");
      case mainCategories[1]?.english:
        return prepareFAQData("ads_motors");
      case mainCategories[2]?.english:
        return prepareFAQData("trust_safety");
      case mainCategories[3]?.english:
        return prepareFAQData("troubleshooting");
      default:
        return [];
    }
  };

  const getText = (item) => {
    return lang === "ar" ? item.arabic : item.english;
  };

  return (
    <ContainerFluid>
      <HeaderHelmet>
        <meta name="title" content="" />
        <meta name="description" content="" />
        <meta name="keywords" content="" />
        <title>Lisit | FREQUENTLY ASKED QUESTION</title>
      </HeaderHelmet>
      <Container className="my-4 mx-4">
        {status === "loading" ? (
          <div className="h-[50vh] flex justify-center items-center">
            <Loader />
          </div>
        ) : (
          <>
            <H1 className={`font-semibold text-2xl text-center text-secondary`}>
              {lang === "en"
                ? StaticDataObject?.webEnglish
                : StaticDataObject?.webArabic}
            </H1>
            <div className="flex flex-col my-6 md:flex-row md:items-start">
              <div className="md:mx-0 md:ml-0 text-center w-full md:w-[14rem] bg-[#EAEBEC]  h-auto  max-h-max rounded-md">
                <ul className="flex flex-col  justify-center mx-auto">
                  {mainCategories?.map((item, index) => (
                    <li
                      key={index}
                      className={`text-lg font-semibold hover:text-primary ${
                        lang === "en" ? "font-Montserrat" : "font-Tajawal"
                      } cursor-pointer my-[0.6rem] ${
                        selectedCategory === item?.english ? "text-primary" : ""
                      }`}
                      onClick={() => handleCategoryClick(item)}
                    >
                      {getText(item)}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`accordion ml-0 ${
                  lang === "en" ? " md:ml-10" : " md:mr-10"
                } md:ml-10 w-full`}
              >
                {getFAQData()?.map((faq, index) => (
                  <div key={index} className="mb-4">
                    <h2 id={`accordion-collapse-heading-${index + 1}`}>
                      <button
                        type="button"
                        className={`flex items-center justify-between w-full p-5 mt-4 md:mt-0 font-medium text-secondary border border-b-0 border-gray-200 hover:bg-gray-100 gap-3 rounded-md ${
                          isSectionOpen(`accordion-collapse-body-${index + 1}`)
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          toggleAccordion(
                            `accordion-collapse-body-${index + 1}`
                          )
                        }
                        aria-expanded={isSectionOpen(
                          `accordion-collapse-body-${index + 1}`
                        )}
                        aria-controls={`accordion-collapse-body-${index + 1}`}
                        style={{
                          background: "#EAEBEC",
                          borderBottom: "1px solid white",
                        }}
                      >
                        <H2 className={`font-bold text-lg`}>
                          {lang === "en"
                            ? faq?.question?.en
                            : faq?.question?.ar}
                        </H2>
                        <svg
                          className={`w-5 h-5 ${
                            isSectionOpen(
                              `accordion-collapse-body-${index + 1}`
                            )
                              ? "rotate-180"
                              : ""
                          } shrink-0 ${
                            isSectionOpen(
                              `accordion-collapse-body-${index + 1}`
                            )
                              ? "open"
                              : ""
                          }`}
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 10 6"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5 5 1 1 5"
                          />
                        </svg>
                      </button>
                    </h2>
                    <div
                      id={`accordion-collapse-body-${index + 1}`}
                      className={`${
                        isSectionOpen(`accordion-collapse-body-${index + 1}`)
                          ? "block rounded-md"
                          : "hidden"
                      }`}
                      aria-labelledby={`accordion-collapse-heading-${
                        index + 1
                      }`}
                      style={{
                        background: "#EAEBEC",
                        borderTop: "1px solid white",
                      }}
                    >
                      <div className="p-5 ">
                        <p
                          className={`text-justify text-base text-secondary ${
                            lang === "en" ? "font-Montserrat" : "font-Tajawal"
                          }`}
                          dangerouslySetInnerHTML={{
                            __html:
                              lang === "en" ? faq?.answer?.en : faq?.answer?.ar,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </Container>
    </ContainerFluid>
  );
};


export default FAQ;
