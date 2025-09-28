// AuthProvider.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkUserExist } from "../store/authSlice";
import { Loader } from "./Loader";


export const AuthProvider = ({ children }) => {
  const { isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkUserExist());
  }, [dispatch]);

  if (isLoading) return <Loader />;

  return children;
};
