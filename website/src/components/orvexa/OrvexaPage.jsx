"use client";

import OrvexaClient from "./OrvexaClient";
import Header from "../layout/Header/Header";
import {
  clearAuthStorage,
  getCurrentUser,
  getStudentPortfolio,
  updateStudentPortfolio,
} from "../../lib/auth-api";
import * as assistantApi from "../../lib/assistant-api";

const authApi = {
  clearAuthStorage,
  getCurrentUser,
  getStudentPortfolio,
  updateStudentPortfolio,
};

function getAccessToken() {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem("innoknowvex_access_token");
}

export default function OrvexaPage() {
  return (
    <OrvexaClient
      Header={Header}
      authApi={authApi}
      assistantApi={assistantApi}
      getAccessToken={getAccessToken}
    />
  );
}
