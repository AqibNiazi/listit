import { useSelector } from "react-redux";
import { languageState, TranslationDatastate } from "../store/translationSlice";

const useTranslate = () => {
  const lang = useSelector(languageState);
  const TranslationData = useSelector(TranslationDatastate);

  const t = (data) => {
    let temp = lang.trim();
    return TranslationData?.[data]?.[temp] || "no data";
  };
  return { t };
};

export default useTranslate;
