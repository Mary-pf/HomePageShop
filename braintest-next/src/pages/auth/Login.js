"use client";

import React, { useState } from "react";
import axios from "axios";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

const PhoneSchema = Yup.object({
  phone: Yup.string().required("شماره موبایل الزامی است"),
});

const OtpSchema = Yup.object({
  otp: Yup.string().required("کد تأیید الزامی است"),
});

const Login = () => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.NEXT_PUBLIC_API_URL;

  const handleSendOtp = async (values, { setSubmitting, setErrors }) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/auth`, {
        params: { mobile: values.phone },
      });

      if (res.status === 200) {
        setPhone(values.phone);
        setStep(2);
      } else {
        setErrors({ phone: "خطا در ارسال کد تأیید" });
      }
    } catch (error) {
      setErrors({ phone: "خطا در ارسال کد تأیید" });
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (values, { setSubmitting, setErrors }) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/auth/login-or-register`, {
        mobile: phone,
        code: values.otp,
      });

      if (res.status === 200) {
        const { token, user } = res.data;
        localStorage.setItem("token", token);

        if (user.hasCompletedProfile) {
          window.location.href = "/dashboard";
        } else {
          window.location.href = "/complete-profile";
        }
      } else {
        setErrors({ otp: "کد وارد شده اشتباه است" });
      }
    } catch (error) {
      setErrors({ otp: "کد وارد شده اشتباه است" });
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="limiter">
      <div className="container-login100">
        <div className="wrap-login100">
          <div className="login100-form validate-form d-flex flex-column align-items-center justify-content-center">
            {step === 1 && (
              <>
                <h2 className="txt-4 mb-4">ورود / ثبت‌نام</h2>
                <Formik
                  initialValues={{ phone: "" }}
                  validationSchema={PhoneSchema}
                  onSubmit={handleSendOtp}
                >
                  {({ isSubmitting, errors, touched }) => (
                    <Form>
                      <div className="mb-3 position-relative">
                        <Field
                          name="phone"
                          className={`form-control ${
                            errors.phone && touched.phone ? "is-invalid" : ""
                          }`}
                          placeholder="شماره موبایل"
                        />
                        {errors.phone && touched.phone && (
                          <>
                            <i className="fa fa-exclamation-circle invalid-feedback-icon"></i>
                            <div className="invalid-feedback-tooltip">
                              {errors.phone}
                            </div>
                          </>
                        )}
                      </div>
                      <button
                        className="login100-form-btn"
                        type="submit"
                        disabled={isSubmitting || loading}
                      >
                        {loading ? "در حال ارسال..." : "ارسال کد"}
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="mb-4">کد تأیید</h2>
                <Formik
                  initialValues={{ otp: "" }}
                  validationSchema={OtpSchema}
                  onSubmit={handleVerifyOtp}
                >
                  {({ isSubmitting, errors, touched }) => (
                    <Form>
                      <div className="mb-3 position-relative">
                        <Field
                          name="otp"
                          className={`form-control ${
                            errors.otp && touched.otp ? "is-invalid" : ""
                          }`}
                          placeholder="کد تأیید"
                        />
                        {errors.otp && touched.otp && (
                          <>
                            <i className="fa fa-exclamation-circle invalid-feedback-icon"></i>
                            <div className="invalid-feedback-tooltip">
                              {errors.otp}
                            </div>
                          </>
                        )}
                      </div>
                      <button
                        className="login100-form-btn"
                        type="submit"
                        disabled={isSubmitting || loading}
                      >
                        {loading ? "در حال بررسی..." : "تأیید کد"}
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </div>

          <div
            className="login100-pic js-tilt"
            data-tilt
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img src="/assets/Images/logo (2).png" alt="IMG" style={{width: "70%"}} />
            <p
              style={{
                marginTop: "10px",
                fontWeight: "bold",
                color: "#333",
              }}
            >
              BrainTest
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;