import React from "react";
import toast from "react-hot-toast";
import * as yup from "yup";
import { contact_bg} from "@Asset";
import {
  ContainerFluid,
  Container,
  H1,
  Form,
  TextInput,
  TextArea,
  Button,
  HeaderHelmet,
} from "@UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { useFormik } from "formik";
import useTranslate from "@hooks/useTranslate"; 
const ContactUs = () => {
  const { t } = useTranslate();
  const contactUsSchema = yup.object().shape({
    name: yup.string().required(`${t("username_required")}`),
    email: yup
      .string()
      .email(`${t("error_valid_email")}`)
      .required(`${t("email_required")}`),
    phone: yup
      .string()
      .matches(/^[0-9]{10}$/, `${t("phone_rule")}`)
      .required(`${t("phone_number_required")}`),
    comment: yup.string().required(`${t("comment_required")}`),
  });
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isSubmitting,
  } = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      comment: "",
    },
    validationSchema: contactUsSchema,
    onSubmit: async (values, actions) => {
      try {
        const response = await clientBaseURL.post(clientEndPoints.contactUs, {
          data: {
            name: values.name,
            email: values.email,
            phone: `+${values.phone})`,
            comment: values.comment,
          },
        });

        if (response.status >= 200 && response.status < 300) {
         
          actions.resetForm();
          toast.success(response?.data?.message);
        }
      } catch (error) {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error || error?.response?.data?.message
          );
        }
      }
    },
  });

  return (
    <ContainerFluid>
      <div
        className="bg-cover bg-center my-4 xl:mx-2 mx-4  rounded-md"
        style={{ backgroundImage: `url(${contact_bg})` }}
      >
        <HeaderHelmet>
          <meta name="title" content="" />
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <title>Lisit | Contact Us</title>
        </HeaderHelmet>
        <Container className="my-10 mx-5">
          <H1 className="font-bold text-white text-2xl font-Montserrat text-center">
            {t("get_in_touch")}
          </H1>
          <div className="flex justify-center mt-2">
            <Form onSubmit={handleSubmit} className="max-w-md">
              <TextInput
                className="w-full rounded placeholder:text-gray-400 text-base  px-3 py-2"
                label={t("name")}
                placeholder={t("full_name")}
                type="text"
                id="Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.name}
                touched={touched.name}
              />
              <TextInput
                className="w-full rounded placeholder:text-gray-400 placeholder:capitalize text-base  px-3 py-2"
                label={t("email")}
                placeholder={t("email_address")}
                type="email"
                id="Email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.email}
                touched={touched.email}
              />
              <TextInput
                className="w-full rounded placeholder:text-gray-400 text-base  px-3 py-2"
                label={t("phone")}
                placeholder={t("enter_phone_number")}
                id="phone"
                type="number"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.phone}
                touched={touched.phone}
              />
              <TextArea
                className="w-full rounded placeholder:text-gray-400 text-base  px-3 py-2"
                label={t("comment")}
                placeholder={t("leave_a_message_here")}
                id="Comment"
                name="comment"
                value={values.comment}
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.comment}
                touched={touched.comment}
              />
              <Button
                type="submit"
                className="w-full mb-4 bg-primary text-lg font-Montserrat font-semibold text-white px-2 py-3 rounded-md"
                disabled={isSubmitting}
              >
                {isSubmitting ? t("sending") : t("send")}
              </Button>
            </Form>
          </div>
        </Container>
      </div>
    </ContainerFluid>
  );
};

export default ContactUs;
