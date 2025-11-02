// AdsMenu component
import React, { useEffect } from "react";
import { Container, Logo, H2 } from "@UI";
import Wrapper from "../UI/Wrapper";
import MenuItems from "../UI/MenuItems";
import { useDispatch } from "react-redux";
import { removeSelectedCategory } from "@store/categorySlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)


const AdsMenu = () => {
  const dispatch = useDispatch();
  const { t } = useTranslate(); //(destructure t function from hook)

  useEffect(() => {
    return () => {
      dispatch(removeSelectedCategory([]));
    };
  }, [dispatch]);

  return (
    <Container className="flex justify-center">
      <Wrapper className="my-8 w-full max-w-md mx-4">
        <Logo className="w-20" />
        <H2 className="font-semibold text-2xl text-secondary font-Montserrat  mb-6 text-center">
          {t("ads_menu_title")}
        </H2>
        <MenuItems />
      </Wrapper>
    </Container>
  );
};

export default AdsMenu;
