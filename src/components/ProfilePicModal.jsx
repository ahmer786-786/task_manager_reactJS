import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "bootstrap";
import { updateFile, uploadFile } from "../store/authSlice";

export const ProfilePicModal = () => {
  const { user, isUploading, error, isUpdatingFile } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  // for checking the image is already exist
  const [isImage, setIsImage] = useState(false);
  // for checking the image is selected or changes  to allow submit
  const [isChanged, setIsChanged] = useState(false);
  // for checking on update image is saved successfully or not
  const [isImageSaved, setIsImageSaved] = useState(false);

  // for setting image is exist or not
  useEffect(() => {
    if (user && "photoUrl" in user && user.photoUrl) {
      setIsImage(true);
    }
  }, [user]);

  // for accessing bootstrap modal
  const picModal = useRef(null);
  const [instance, setInstance] = useState(null);

  // for bootstrap modal
  useEffect(() => {
    if (picModal.current && !instance) {
      const instanceRef = new Modal(picModal.current);
      setInstance(instanceRef);
    }
  }, [picModal, instance]);

  // on success close modal
  const onSuccessClose = () => {
    setIsImageSaved(true);
  };

  // for file managing
  const [file, setFile] = useState("");
  const [fileUrl, setFileUrl] = useState(null);

  // on Pic Chnage
  const onPicChange = (e) => {
    const fileObj = e.target.files[0];
    if (fileObj) {
      // setIsImage(true);
      setIsChanged(true);
      setFile(fileObj);
      const fakeUrl = URL.createObjectURL(fileObj);
      setFileUrl(fakeUrl);
    }
  };

  const onModalClose = () => {
    setIsImageSaved(false);
    setFile("");
    setFileUrl(null);
  };

  const onPicUploadSubmit = (e) => {
    e.preventDefault();
    dispatch(uploadFile({ file, onSuccessClose }));
  };
  const onPicUpdateSubmit = (e) => {
    e.preventDefault();
    dispatch(updateFile({ file, onSuccessClose }));
  };

  return (
    //   <!-- Modal -->
    <div
      className="modal profilePicModal globalModal fade"
      id="profilePicModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
      aria-labelledby="profilePicModal"
      aria-hidden="true"
      ref={picModal}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content profile-pic-content">
          <div className="modal-body">
            <button
              type="button"
              className="modal-close-btn"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={() => onModalClose()}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            {!isImageSaved ? (
              <h5 className="modal-title" id="profilePicModalLabel">
                Upoad your Profile Picture
              </h5>
            ) : (
              <h5 className="modal-title" id="profilePicModalLabel">
                Profile Picture taken
              </h5>
            )}

            <div className="modal-content-container mt-3">
              <form action="POST">
                <div className="image-uploader-viewer">
                  {isImage && user.photoUrl && (
                    <img
                      src={user && user.photoUrl}
                      alt="user-image"
                      className="image-displayer"
                    />
                  )}
                  {fileUrl && (
                    <img
                      src={`${fileUrl && fileUrl}`}
                      className="image-displayer"
                      alt="user-image"
                    />
                  )}
                  <div
                    className={`position-relative ${isImage && "h-100 w-100"}`}
                  >
                    <input
                      className={isImage && "d-none"}
                      type="file"
                      id="file"
                      name="file"
                      onChange={(e) => onPicChange(e)}
                      // value={file}
                    />
                    {!isImage && (
                      <img
                        src="/pagesImages/image-uploader-icon.png"
                        className="default-icon"
                        alt="icon"
                      />
                    )}
                  </div>

                  {!isImage && !isImageSaved && (
                    <span className="image-uploader-span">
                      Tap Icon to Select Picture
                    </span>
                  )}
                  {isImage && !isImageSaved && (
                    <button className="image-uploader-span">
                      Tap to Update Picture
                      <input
                        type="file"
                        name="file"
                        id="file"
                        onChange={(e) => onPicChange(e)}
                        // value={file}
                      />
                    </button>
                  )}
                  {isImageSaved && !error && (
                    <span className="check-span">
                      <img
                        src="/pagesImages/check-circle.png"
                        alt="check-img"
                      />
                    </span>
                  )}
                </div>
                {!user.photoUrl && !isImageSaved && (
                  <button
                    type="submit"
                    disabled={!isChanged || file == ""}
                    className="submit_btn profile-save-btn px-5"
                    onClick={(e) => onPicUploadSubmit(e)}
                  >
                    {isUploading ? (
                      <div
                        className="spinner-border text-light"
                        style={{ height: "20px", width: "20px" }}
                        role="status"
                      ></div>
                    ) : (
                      " Upload Picture"
                    )}
                  </button>
                )}
                {user.photoUrl && !isImageSaved && (
                  <button
                    type="submit"
                    disabled={!isChanged || file == ""}
                    className="submit_btn profile-save-btn px-5"
                    onClick={(e) => onPicUpdateSubmit(e)}
                  >
                    {isUpdatingFile ? (
                      <div
                        className="spinner-border text-light"
                        style={{ height: "20px", width: "20px" }}
                        role="status"
                      ></div>
                    ) : (
                      " Update Picture"
                    )}
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
