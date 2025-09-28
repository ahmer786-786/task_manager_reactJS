import { Modal } from "bootstrap";
import { useEffect, useRef, useState } from "react";

export const useLogoutModal = (isLogoutShow, setLogoutNotShow) =>{
    

  // for managing modal ref
  const logoutModalRef = useRef(null);
  const [logoutModal, setLogoutModal] = useState(null);

  // checking and setiing modal instance
  useEffect(() => {
    if (logoutModalRef.current && !logoutModal) {
      const instance = new Modal(logoutModalRef.current);
      setLogoutModal(instance);
    }
  }, [logoutModalRef, logoutModal]);

  // showing and hiding modal
  useEffect(() => {
    if (logoutModal && isLogoutShow) {
      logoutModal.show();
    }
  }, [isLogoutShow, logoutModal]);

  const hidelogoutModal = () => {
    logoutModal.hide();
    setLogoutNotShow();
  };

  return{
    logoutModalRef,
    hidelogoutModal,
    logoutModal
  }

}