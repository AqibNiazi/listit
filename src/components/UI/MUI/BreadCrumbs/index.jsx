import * as React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { useDispatch, useSelector } from "react-redux";
import { removeSelectedCategory } from "@store/categorySlice";
import useTranslate from "@hooks/useTranslate";

import { languageState } from "@store/translationSlice";
export default function BreadCrumbs({ className, separatorContent }) {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [data, setdata] = React.useState([]);
  const dispatch = useDispatch();
  const breadcrumlinks = useSelector(
    (state) => state?.category?.selectedCategory
  );
  React.useEffect(() => {
    setdata([...breadcrumlinks]);
  }, [breadcrumlinks]);
  const handleRemoveBread = (data) => {
    if (data === 0) {
      dispatch(removeSelectedCategory([]));
    } else {
      dispatch(removeSelectedCategory(data));
    }
  };
  return (
    <div className={className}>
      <Stack>
        <Breadcrumbs separator={separatorContent} aria-label="breadcrumb">
          <Link
            underline="hover"
            className="cursor-pointer !font-Montserrat"
            key="2"
            color="inherit"
            to="/material-ui/getting-started/installation/"
            onClick={() => handleRemoveBread(0)}
          >
           {t("motors")}
          </Link>
          {data?.length > 0 &&
            data?.map((items) => {
             
              return (
                <Link
                  underline="hover"
                  className={`cursor-pointer ${lang==="en"?"font-Montserrat":"!font-Tajawal"}`}
                  key="2"
                  color="inherit"
                  to="/material-ui/getting-started/installation/"
                  onClick={() => handleRemoveBread(items)}
                >
                  {lang==="en" ? items?.name:items?.name_ar}
                </Link>
              );
            })}
        </Breadcrumbs>
      </Stack>
    </div>
  );
}
