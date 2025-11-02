import React, { useState, useRef, useEffect } from "react";
import {
  FontAwesomeIcon,
  faEllipsisVertical,
  faTimes,
  faSolidLocationDot,
  faFile,
  faVideo,
  empty_chat,
  faRotateRight,
  faArrowLeft,
} from "@Asset"; // Import FontAwesomeIcon as per your project setup
import { fetchSingleRecord } from "@helper";
import { Link, useParams } from "react-router-dom";
import { clientBaseURL, clientEndPoints, socketUrl } from "@api/constants";
import { ContainerFluid, PositionedMenu, HeaderHelmet } from "@UI";
import io from "socket.io-client";
import toast from "react-hot-toast";
import { userDataState } from "@store/loginSlice";
import { useSelector } from "react-redux";
import DeleteMessagePermission from "../UI/Model/DeleteMessagePermission";
import { HandleErrorMsg } from "@helper";
import ImageViewer from "../../utilities/ImageViewer";
import LocationPicker from "../../utilities/LocationPicker";
import { Checkbox, Button, Modal } from "antd";
import AutoComplete from "../../utilities/maps/AutoComplete";
import googleMapIcon from "../../assets/Icons/googleMapsIcon.webp";
import wordimages from "../../assets/Icons/wordimages.jpeg";
import pdfimages from "../../assets/Icons/pdfimages.png";
import { boolean } from "yup";
import { DeleteOutlined } from "@ant-design/icons";
import Loader from "../UI/Loader";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { unsetChatIds } from "../../store/navigationOnNotificationSlice";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, getTranslatedValue, TimeAgo } from "@helper";
import { text } from "@fortawesome/fontawesome-svg-core";

const Chats = () => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const notificationChatIdState = useSelector(
    (state) => state?.notificationNavigationState
  );
  const dispatch = useDispatch();
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [filePreviews, setFilePreviews] = useState([]);
  const [chatData, setChatData] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const fileInputRef = useRef(null);
  const messageContainerRef = useRef(null);
  const userDataRedux = useSelector(userDataState);
  const [isLoading, setIsLoading] = useState(false);
  const [filteredChatData, setFilteredChatData] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChatIndex, setSelectedChatIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showSideButtonDiv, setShowSideButtonDiv] = useState(true);
  const [showMessageDiv, setShowMessageDiv] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionType, setActionType] = useState("");
  const [isSocketConnected, setSocketIsConnected] = useState(false);
  const [roomsIdentifier, setRoomIdentifier] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [visibleImage, setImageVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [handleLocationselection, handleLocationSelect] = useState(null);
  const [handleBlockToid, SetBlockToid] = useState(null);
  const [blockStatus, SetBlockStatusState] = useState(false);
  const [allBlockInfo, SetAllBlockInfoState] = useState(false);
  const [handleMessagesCheckbox, SethandleMessagesCheckboxState] =
    useState(false);
  const [handleDeleteMessageId, SethandlehandleDeleteMessageIdState] = useState(
    []
  );
  const [deleteMesgLoader, setDeleteMesgLoader] = useState(false);
  const [typingStatus, setTypingStatus] = useState(false);

  const menuItems = [
    { label: t("delete"), onClick: () => handleActionClick(t("delete")) },
    handleMessagesCheckbox === false
      ? { label: t("select"), onClick: () => handleDeleteMessage("Select") }
      : {
        label: t("deselect"),
        onClick: () => handleDeSelectMessage("deSelect"),
      },

    blockStatus && allBlockInfo == "me"
      ? { label: t("unBlock"), onClick: () => handleActionClick(t("unblock")) }
      : { label: t("block"), onClick: () => handleActionClick(t("block")) },
    // { label: "Block", onClick: () => handleActionClick("Block") },
    // Add more items as needed
  ];
  // get toId of block user function
  const getCurrentToIdFOrBlockFun = (chatTo) => {
    SetBlockToid(chatTo);
  };
  // get toId of block user function is end here

  // set block status function is start here
  const setBlockStatusFun = (blockStatusData) => {
    // console.log("changestatus", blockStatusData)
    SetBlockStatusState(blockStatusData);
  };
  // set block status function is end here

  useEffect(() => {
    console.log("useeffect", notificationChatIdState);
    if (!isSocketConnected) return
    if (
      notificationChatIdState?.chatToId &&
      notificationChatIdState?.chatRefId
    ) {
      (filteredChatData || chatData?.data)
        ?.sort((a, b) =>
          new Date(a.lastchat[0]?.messagetime) >
            new Date(b.lastchat[0]?.messagetime)
            ? -1
            : 1
        )
        ?.map((item, ind) => {
          if (
            item?.to == notificationChatIdState?.chatToId &&
            item?.refid == notificationChatIdState?.chatRefId
          ) {
            handleSpecificClick(item?.to, item?.refid, item, ind);
            // dispatch(unsetChatIds());
          }
        });
    }

    return () => {
      dispatch(unsetChatIds());
    };
  }, [notificationChatIdState, chatData, isSocketConnected])



  useEffect(() => { }, [handleBlockToid]);
  const showLocationModal = () => {
    setIsLocationModalOpen(true);
  };
  const handleLocationModalCancel = () => {
    setIsLocationModalOpen(false);
    setInputValue("");
    handleLocationSelect(null);
  };

  const handleOk = () => {
    setIsLocationModalOpen(false);
  };
  useEffect(() => {
    if (handleLocationselection) {
      setInputValue(handleLocationselection);
      handleLocationSelect(null);
    }
    console.log("handleLocationSelect", handleLocationSelect);
  }, [handleLocationselection]);

  // const [messageInput, setMessageInput] = useState("");

  const socket = useRef();
  const userId = userDataRedux?.ID;

  // const socket = new WebSocket("ws://192.168.100.73/socket.io/", ["upgrade"]);
  useEffect(() => {
    socket.current = io(socketUrl, {
      transports: ["websocket"],
    });
    socket.current.on("connect", () => {
      console.log("connected");
      setSocketIsConnected(true);
    });

    socket.current.on("disconnect", () => {
      console.log("disconnected");
      setSocketIsConnected(false);
    });
    socket.current.on("receive", async (data) => {
      console.log("received", data);
      await getAllChats();
      socket.current.emit("joinroom", { userid: userId });
      await handleReloadChat(data?.To, data?.Refid);
      // console.log("toid", data?.To)
    });
    socket.current.on("connectedrooms", (data) => {
      console.log("rooms", Object.keys(data));
      setRoomIdentifier(Object.keys(data));
    });
    console.log("socket", socket);
    return () => {
      // Clean up the socket connection when the component unmounts
      socket.current.disconnect();
      setSocketIsConnected(false);
    };
  }, []);

  useEffect(() => {
    if (isSocketConnected && socket) {
      console.log("joinn");
      socket.current.emit("joinroom", { userid: userId });
    }
  }, [isSocketConnected]);

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    const newFiles = Array.from(files).slice(0, 10 - selectedFiles.length);

    if (newFiles.length === 0) {
      // No new files to add
      return;
    }

    setSelectedFiles((prevFiles) => [...prevFiles, ...newFiles]);

    const previews = [];
    for (let i = 0; i < newFiles.length; i++) {
      const reader = new FileReader();
      reader.onloadend = () => {
        previews.push(reader.result);
        if (previews.length === newFiles.length) {
          setFilePreviews((prevPreviews) => [...prevPreviews, ...previews]);
        }
      };
      reader.readAsDataURL(newFiles[i]);
    }

    console.log("files", newFiles);
    // newFiles?.length > 0 &&
    //   newFiles?.forEach((item) => {
    //     formdata.append("files", item);
    //   });
  };

  const handleSendLocation = () => {
    // console.log("I want to send my location");
    showLocationModal();
  };

  const handleAttachedFiles = () => {
    // Trigger the file input click event
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDeleteFile = (index) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);

    const updatedPreviews = [...filePreviews];
    updatedPreviews.splice(index, 1);
    setFilePreviews(updatedPreviews);
  };

  const openRenameModel = () => {
    setIsRenameOpen(true);
  };

  const handleActionClick = (action) => {
    setIsModalOpen(true);
    setActionType(action);
  };

  const handleConfirmAction = (action) => {
    // Perform action based on the actionType (Delete or Block)
    // console.log(`Confirmed ${action}`);
    setIsModalOpen(false);
  };

  const handleCancelAction = () => {
    // console.log(`Cancelled ${actionType}`);
    setIsModalOpen(false);
  };

  const calculateTimeDifference = (messageTime) => {
    const currentTime = new Date();
    const messageDateTime = new Date(messageTime);

    const timeDifference = Math.floor(
      (currentTime - messageDateTime) / (60 * 1000)
    ); // in minutes

    if (timeDifference < 1) {
      return "Just now";
    } else if (timeDifference < 60) {
      return `${timeDifference}m ago`;
    } else if (timeDifference < 1440) {
      return `${Math.floor(timeDifference / 60)}h ago`;
    } else {
      return `${Math.floor(timeDifference / 1440)}d ago`;
    }
  };

  const handleChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    // Filter chatData based on the search term
    const filteredData = chatData?.data.filter(
      (chat) =>
        chat.user[0]?.name.toLowerCase().includes(term.toLowerCase()) ||
        fetchSingleRecord(chat.ad, "title")
          ?.value.toLowerCase()
          .includes(term.toLowerCase())
      // getTranslatedValue(lang,)
    );
    setFilteredChatData(filteredData);
  };

  const handleReloadChat = async (to, refid) => {
    try {
      setIsLoading(true); // Set loading to true
      const token = localStorage.getItem("token");

      const refreshedResponse = await clientBaseURL.get(
        `${clientEndPoints.GETSpecificChat}?to=${to}&refid=${refid}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const refreshedMessagesArray = refreshedResponse.data.data;
      setMessages(refreshedMessagesArray);
    } catch (error) {
      console.error("Error reloading chat:", error);
      HandleErrorMsg("", error);
      // Handle the error as needed
    } finally {
      setIsLoading(false); // Set loading to false when request is completed
    }
  };

  const handleSpecificClick = async (toId, adId, chat, index) => {
    // console.log("warning", toId, adId, chat, index)
    // console.log("yr i am call ", chat)

    getCurrentToIdFOrBlockFun(chat);
    setSelectedChatIndex(index);
    setSelectedChat({
      ...chat,
      userName: chat.user[0]?.name,
      profilePicture: chat.user[0]?.profilePicture,
    });
    FindCurrentRoom(toId, adId);
    // Update state to show message div and hide Side Button full Div
    setShowMessageDiv(true);
    setShowSideButtonDiv(false);

    try {
      const token = localStorage.getItem("token");

      // console.log("User Data from local storage:", userId);

      const response = await clientBaseURL.get(
        `${clientEndPoints.GETSpecificChat}?to=${toId}&refid=${adId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // console.log("API Response:", response.data);

      // Assuming the API response has a 'data' property containing an array of messages
      const messagesArray = response.data.data;
      console.log("specificlick", response);
      SetBlockStatusState(response?.data?.blockInfo?.status);
      SetAllBlockInfoState(response?.data?.blockInfo?.blocked_by);

      // Update state to trigger a re-render with the new messages
      setMessages(messagesArray);
    } catch (error) {
      console.error("Error calling specific API:", error);
      HandleErrorMsg("", error);
      // Handle the error as needed
    }
  };

  const FindCurrentRoom = (toId, adId) => {
    let toFrom = `${adId} - ${toId} - ${userId}`;
    let fromTo = `${adId} - ${userId} - ${toId}`;
    if (roomsIdentifier?.length > 0) {
      console.log("i am in", fromTo);
      for (let i = 0; i < roomsIdentifier?.length; i++) {
        if (roomsIdentifier[i] === toFrom) {
          setCurrentRoom(roomsIdentifier[i]);
          break;
        } else if (roomsIdentifier[i] === fromTo) {
          setCurrentRoom(roomsIdentifier[i]);
          break;
        }
      }
    }
  };

  const handleSendClick = async () => {
    SethandleMessagesCheckboxState(false);
    SethandlehandleDeleteMessageIdState([]);
    try {
      setIsLoading(true); // Set loading to true when sending message
      const token = localStorage.getItem("token");
      const adId = selectedChat?.refid;
      const to = selectedChat?.to;

      // Check if inputValue is empty
      if (!inputValue.trim() && selectedFiles?.length === 0) {
        toast.error("Cannot send empty message");
        return; // Exit function
      }
      if (!currentRoom) {
        toast.error("current room not selected");
        return;
      }
      const formdata = new FormData();
      selectedFiles?.length > 0 &&
        selectedFiles?.forEach((item) => {
          formdata.append("files", item);
        });
      let attachmentdata = "";
      if (selectedFiles?.length > 0) {
        let result = await clientBaseURL?.post(
          clientEndPoints?.fileUpload,
          formdata
        );
        if (result?.status === 201) {
          attachmentdata = result?.data?.data;
        }
      }

      if (!isSocketConnected) return;
      // Prepare the data payload
      const myData = {
        message: inputValue ? inputValue : "",
        refid: adId,
        to: to,
        roomName: currentRoom,
        from: userId,
        attachment: attachmentdata ? attachmentdata : "",
      };

      socket.current.emit("send", myData);

      // Make the POST request to /api/chat/add
      // const response = await clientBaseURL.post(
      //   clientEndPoints.SendMessage,
      //   { data: myData },
      //   {
      //     headers: {
      //       Authorization: `Bearer ${token}`,
      //     },
      //   }
      // );
      // console.log("Message Sent Successfully:", response.data);
      // Fetch updated chat data after sending the message
      // await getAllChats(); chat get from receive event
      // Refresh the div by updating the state with the new messages
      const refreshedResponse = await clientBaseURL.get(
        `${clientEndPoints.GETSpecificChat}?to=${to}&refid=${adId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const refreshedMessagesArray = refreshedResponse.data.data;
      console.log("messages", refreshedMessagesArray);
      setMessages(refreshedMessagesArray);
    } catch (error) {
      HandleErrorMsg("", error);
      // Handle the error as needed
    } finally {
      // Clear input and selected files after sending the message
      setIsLoading(false); // Set loading to false when request is completed
      setInputValue("");
      setSelectedFiles([]);
      setFilePreviews([]);
    }
  };

  const getAllChats = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await clientBaseURL.get(clientEndPoints.GetAllChats, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // console.log("i am delete mesege get all chats", response?.data);
      setChatData(response?.data);
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  };

  useEffect(() => {
    getAllChats();
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    // console.log("++++++", userDataRedux.ID);
  }, [userDataState]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, []);
  useEffect(() => {


    const handleTypingStatus = () => {
      setTypingStatus(true)
    }

    const keyupHandleTypingStatus = () => {
      setTypingStatus(false)
    }

    window.addEventListener("onkeydown", handleTypingStatus)
    // return () => {
    window.removeEventListener("onkeydown", handleTypingStatus)
    // }
    window.addEventListener("onkeyup", keyupHandleTypingStatus)
    // return () => {
    window.removeEventListener("onkeyup", keyupHandleTypingStatus)
    // }
  }, []);
  useEffect(() => {
    console.log("hichat", chatData);
  }, [chatData]);

  // useEffect(() => {

  //   const interval = setInterval(() => {
  //     if (selectedChat) {
  //       handleReloadChat(selectedChat.to, selectedChat.refid);
  //     }
  //   }, 1 * 60 * 1000);

  //   return () => clearInterval(interval);
  // }, [selectedChat]);

  const renderMedia = (mediaLinksString, isMe) => {
    const mediaLinks = mediaLinksString.split(",").map((link) => link.trim());

    return mediaLinks.map((link, index) => {
      const extension = link.split(".").pop().toLowerCase();
      if (/\.(jpeg|jpg|gif|png|webp)$/i.test(link)) {
        return (
          <div
            className={
              isMe === "from"
                ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
                : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
            }
          >
            <img
              key={index}
              src={link}
              alt={`Img ${index + 1}`}
              className="w-[200px] cursor-pointer"
              onClick={() => {
                setImageVisible(true);
                setSelectedImage(link);
              }}
            />
          </div>
        );
      } else if (/\.(pdf)$/i.test(link)) {
        return (
          // <embed
          //   key={index}
          //   src={link}
          //   type="application/pdf"
          //   width="100%"
          //   height="500px"
          // />
          <div
            className={
              isMe === "from"
                ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
                : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
            }
          >
            <div className="h-full w-full">
              <img
                src={pdfimages}
                alt="word file"
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => window.open(link, "_blank")}
              />
            </div>
          </div>
        );
      } else if (/\.(doc|docx|odt)$/i.test(link)) {
        return (
          // <iframe
          //   key={index}
          //   src={`https://view.officeapps.live.com/op/embed.aspx?src=${link}`}
          //   width="200px"
          //   height="200px"
          //   className="overflow-hidden"
          // />
          <div
            className={
              isMe === "from"
                ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
                : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
            }
          >
            <div className="h-full w-full">
              <img
                src={wordimages}
                alt="word file"
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => window.open(link, "_blank")}
              />
            </div>
          </div>
        );
      } else if (/\.(mp4|ogg|webm)$/i.test(link)) {
        return (
          <div
            className={
              isMe === "from"
                ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
                : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
            }
          >
            <video
              key={index}
              controls
              src={link}
              width="200px"
              height="auto"
            />
          </div>
        );
      } else {
        return (
          <div
            className={
              isMe === "from"
                ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
                : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
            }
          >
            <p key={index}>Unsupported media format for: {link}</p>
          </div>
        );
      }
    });
  };

  const renderMessage = (msg, isMe) => {
    var linkPattern =
      /https?:\/\/www\.google\.com\/maps\/@(-?\d+\.\d+),(-?\d+\.\d+),\d+z/;
    if (msg.match(linkPattern)) {
      return (
        <div
          className={
            isMe === "from"
              ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
              : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
          }
        >
          <div
            onClick={() => window.open(msg, "_blank")}
            className="text-white cursor-pointer"
          >
            <div className="w-[200px] h-[200px]">
              <img
                src={googleMapIcon}
                alt="map"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="mt-6">Click to view this location</span>
          </div>
        </div>
      );
    } else {
      return (
        <div
          className={
            isMe === "from"
              ? "relative block mr-3 text-sm bg-primary text-white py-2 px-4 shadow rounded-xl"
              : "relative ml-3 text-sm bg-slate-100 py-2 px-4 shadow rounded-xl"
          }
        >
          {msg}
        </div>
      );
    }
  };
  // handle show or hide checkbox for select to delete messages is start from here
  const handleDeleteMessage = () => {
    if (handleMessagesCheckbox == false) {
      SethandleMessagesCheckboxState(true);
    }
  };
  // handle show or hide checkbox for select to delete messages is end here

  // handle hide checkbox for unselect to delete messages is start from here
  const handleDeSelectMessage = () => {
    // if (handleMessagesCheckbox == false) {
    //   SethandleMessagesCheckboxState(true);
    // }
    if (handleMessagesCheckbox == true) {
      SethandleMessagesCheckboxState(false);
      SethandlehandleDeleteMessageIdState([]);
    }
  };
  // handle hide checkbox for unselect to delete messages is start end here

  // handle delete mesegs api function is start from here
  const deleteMessageApiFun = async () => {
    setDeleteMesgLoader(true);

    const token = localStorage.getItem("token"); // Replace

    const deleteMesg = {
      chatids: handleDeleteMessageId,
    };
    try {
      if (handleDeleteMessageId?.length > 0) {
        const res = await clientBaseURL.delete(clientEndPoints.deleteChat, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          data: deleteMesg,
        });
        if (res.status >= 200 && res.status < 300) {
          toast.success(res?.data?.message);
          SethandlehandleDeleteMessageIdState([]);
          SethandleMessagesCheckboxState(false);
          await handleReloadChat(handleBlockToid?.to, handleBlockToid?.refid);
          // await getAllChats()
          // await getSideChats();
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setDeleteMesgLoader(false);
    }
  };
  // handle delete mesegs api function is end here

  // handle checkbox function is start from here
  const HandleMessageCheckBoxFun = (event, msg) => {
    if (event.target.checked) {
      SethandlehandleDeleteMessageIdState([...handleDeleteMessageId, msg?.ID]);
    } else {
      SethandlehandleDeleteMessageIdState(
        handleDeleteMessageId.filter((data, ind) => data != msg?.ID)
      );
    }
  };
  // handle checkbox function is start end here

  return (
    <>
      {isMobile ? (
        <ContainerFluid className="my-4">
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit Chat</title>
          </HeaderHelmet>
          <div className="flex h-[85vh] antialiased text-gray-800">
            <div className="flex flex-row h-full scrollbar-hide w-full overflow-x-hidden">
              {/* Side Button full Div Start */}
              {showSideButtonDiv && (
                <div className="flex flex-col  rounded-2xl mt-6 px-1 scrollbar-hide w-full bg-white flex-shrink-0">
                  <div className="flex flex-row items-center border-b border-gray-300 justify-center py-2 w-full mb-4">
                    <div className="flex items-center">
                      <span className="font-bold text-2xl">
                        {t("all_chats")}
                      </span>
                      <span className="bg-gray-100 rounded-full px-2  ml-2">
                        {filteredChatData?.length || chatData?.data?.length}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    className="w-[95%] rounded-full mb-4 py-[8px] px-[20px] mr-2 ml-2 bg-lightGray"
                    value={searchTerm}
                    onChange={chatData?.data ? handleChange : undefined}
                    placeholder={t("search_here")}
                  />

                  <div className="flex flex-col h-[70vh] mb-6">
                    <div className="flex flex-col space-y-1 scrollbar-hide -mx-1  overflow-y-auto">
                      {(filteredChatData || chatData?.data)
                        ?.sort((a, b) =>
                          new Date(a.lastchat[0]?.messagetime) >
                          new Date(b.lastchat[0]?.messagetime)
                            ? -1
                            : 1
                        )
                        .map((chat, index) => (
                          <button
                            key={index}
                            className="flex flex-row items-center hover:bg-lightPrimary rounded-xl p-4"
                            onClick={() =>
                              handleSpecificClick(
                                chat.to,
                                chat.refid,
                                chat,
                                index
                              )
                            }
                          >
                            {chat.user[0]?.profilePicture ? (
                              <img
                                src={chat.user[0]?.profilePicture}
                                className={`flex bg-contain h-14 w-14 bg-indigo-200 rounded-full ${
                                  lang === "ar" ? "ml-2" : ""
                                }`}
                                alt="user"
                              />
                            ) : (
                              <div
                                className={`${
                                  lang === "ar" ? "ml-2 " : ""
                                } flex items-center justify-center w-10 h-12 bg-primary rounded text-white`}
                              >
                                {chat.user[0]?.name?.charAt(0)}
                              </div>
                            )}
                            <div className="flex justify-between flex-grow ml-3">
                              <div
                                className="flex flex-col text-left"
                                dir={lang === "ar" ? "ltr" : ""}
                              >
                                {/* border black */}

                                <p
                                  className={` ${
                                    lang === "ar" ? "text-right" : "text-left"
                                  } text-xs xs:text-sm font-bold`}
                                  dir={lang === "ar" ? "rtl" : ""}
                                >
                                  {getTranslatedValue(
                                    lang,
                                    fetchSingleRecord(chat.ad, "title"),
                                    "value"
                                  ).length > 15
                                    ? getTranslatedValue(
                                        lang,
                                        fetchSingleRecord(chat.ad, "title"),
                                        "value"
                                      ).substring(0, 15) + "..."
                                    : getTranslatedValue(
                                        lang,
                                        fetchSingleRecord(chat.ad, "title"),
                                        "value"
                                      )}
                                </p>

                                <p
                                  className={` ${
                                    lang === "ar" ? "text-right" : "text-left"
                                  } text-[11px] xs:text-sm font-medium whitespace-nowrap overflow-hidden overflow-ellipsis`}
                                >
                                  {chat.user[0]?.name.length > 15
                                    ? chat.user[0]?.name.substring(0, 15) +
                                      "..."
                                    : chat.user[0]?.name}
                                </p>
                                <p
                                  className={` ${
                                    lang === "ar" ? "text-right" : "text-left"
                                  } text-[10px] xs:text-xs font-normal`}
                                >
                                  {chat?.lastchat[0]?.message?.length > 15
                                    ? chat?.lastchat[0]?.message?.substring(
                                        0,
                                        15
                                      ) + "..."
                                    : chat?.lastchat[0]?.message}
                                </p>
                              </div>

                              <p className="text-xs font-normal whitespace-nowrap overflow-hidden overflow-ellipsis text-gray-400">
                                {/* {calculateTimeDifference(
                                  chat?.lastchat[0]?.messagetime
                                )} */}
                                {TimeAgo(lang, chat?.lastchat[0]?.messagetime)}
                                {/* {calculateTimeDifference(
                                  chat?.lastchat[0]?.messagetime
                                )} */}
                              </p>
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
              {/* Side Button full Div End */}

              {/* show message div */}
              {showMessageDiv && isLoading && (
                <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-gray-900 bg-opacity-50">
                  {/* <Hourglass
                    visible={true}
                    height="80"
                    width="80"
                    ariaLabel="hourglass-loading"
                    wrapperStyle={{}}
                    wrapperClass=""
                    colors={["#A2B615", "#A2B615"]}
                  /> */}
                  <Loader />
                </div>
              )}
              {/* Selected Chat Div Start */}
              {showMessageDiv && selectedChat ? (
                <div className="flex flex-col flex-auto h-full pt-6 w-full">
                  <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl border-2 h-full px-4 py-3">
                    {/* upper div start in chat side */}
                    <div className="relative flex items-center h-16 w-full pb-2 border-b justify-between">
                      {/* Back arrow */}
                      <div className="flex items-center justify-center">
                        <button
                          className="text-primary hover:text-gray-900 px-2"
                          onClick={() => {
                            setShowMessageDiv(false);
                            setShowSideButtonDiv(true);
                          }}
                        >
                          <FontAwesomeIcon icon={faArrowLeft} />
                        </button>
                        <div
                          className={`${
                            lang === "ar" ? "ml-2" : ""
                          } flex items-center justify-center text-xl font-bold mr-2 rounded-full h-10 w-10 bg-lightPrimary`}
                        >
                          {selectedChat?.profilePicture ? (
                            <img
                              src={selectedChat?.profilePicture}
                              alt="Profile Picture"
                              className="w-full h-full rounded-full"
                            />
                          ) : (
                            selectedChat?.userName?.charAt(0)?.toUpperCase()
                          )}
                        </div>

                        <div className={`${lang === "ar" ? "mr-1" : ""}`}>
                          <p className=" text-xs font-semibold break-words ">
                            {selectedChat?.userName}
                          </p>
                          <div className="flex pt-0.5">
                            {/* Reload button */}
                          </div>
                        </div>
                      </div>
                      {/* <div className="absolute right-1"> */}
                      <div className="flex items-center justify-center">
                        {handleDeleteMessageId.length > 0 ? (
                          <button
                            className="w-[25px] p-0 ml-2 h-5 "
                            onClick={deleteMessageApiFun}
                          >
                            {!deleteMesgLoader ? (
                              <DeleteOutlined className="text-[red] text-[20px] " />
                            ) : (
                              <Loader width={14} height={14} color={"red"} />
                            )}
                          </button>
                        ) : null}
                        <button
                          className="ml-2 text-sm text-lightPrimary hover:text-primary focus:text-primary cursor-pointer"
                          onClick={() =>
                            handleReloadChat(
                              selectedChat?.to,
                              selectedChat?.refid
                            )
                          }
                        >
                          <FontAwesomeIcon icon={faRotateRight} />
                        </button>
                        <PositionedMenu
                          openRenameModel={openRenameModel}
                          buttonContent={
                            <FontAwesomeIcon
                              icon={faEllipsisVertical}
                              className="w-4 h-4 pr-1"
                            />
                          }
                          items={menuItems}
                        />
                      </div>
                    </div>
                    {/* upper div end in chat side */}
                    <button className="grid place-items-center w-full">
                      <Link to={`/ad/${selectedChat?.refid}`}>
                        <div className="  h-[fit-content] xs:h-[5rem] max-w-[25rem] shadow-md mt-2 flex">
                          <div className=" grid place-items-center mx-0.5 max-w-[6rem] p-1">
                            <img
                              src={
                                fetchSingleRecord(
                                  selectedChat?.ad,
                                  "add pictures"
                                )
                                  ? fetchSingleRecord(
                                      selectedChat?.ad,
                                      "add pictures"
                                    )?.value.split(",")[0]
                                  : ""
                              }
                              className="flex bg-contain h-16 max-w-[6rem]  bg-indigo-200 rounded"
                              alt="ad"
                            />
                          </div>
                          <div className="mx-0.5 max-w-[14rem]">
                            <div className="pl-1 pt-1.5">
                              {/* <p className="text-base font-bold px-1 text-left">
                                {
                                  fetchSingleRecord(selectedChat.ad, "title")
                                    ?.value
                                }
                              </p> */}
                              <p
                                className={`${
                                  lang === "ar" ? "text-right" : ""
                                } text-[9px] xs:text-base font-bold px-1 text-left`}
                                dir={lang === "ar" ? "rtl" : ""}
                              >
                                {fetchSingleRecord(selectedChat?.ad, "title")
                                  ?.value.length > 17
                                  ? getTranslatedValue(
                                      lang,
                                      fetchSingleRecord(
                                        selectedChat?.ad,
                                        "title"
                                      ),
                                      "value"
                                    ).substring(0, 17) + "..."
                                  : getTranslatedValue(
                                      lang,
                                      fetchSingleRecord(
                                        selectedChat?.ad,
                                        "title"
                                      ),
                                      "value"
                                    ).substring(0, 15) + "..."}
                              </p>
                            </div>
                            <div className=" pl-1 pt-1">
                              <p
                                className={`${
                                  lang === "ar" ? "text-right" : ""
                                } text-[8px] xs:text-xs font-bold px-1 text-left`}
                              >
                                {fetchSingleRecord(
                                  selectedChat?.ad,
                                  "price"
                                ) ? (
                                  <span
                                    className={`${
                                      lang === "ar" ? "ml-1" : ""
                                    } mr-1`}
                                  >
                                    {t("aed")}
                                  </span>
                                ) : (
                                  ""
                                )}
                                {
                                  fetchSingleRecord(selectedChat?.ad, "price")
                                    ?.value
                                }
                              </p>
                            </div>
                            <div
                              className="flex items-center pl-1 pt-1"
                              dir={lang === "ar" ? "ltr" : ""}
                            >
                              <FontAwesomeIcon
                                icon={faSolidLocationDot}
                                className="pl-1 text-tertiary"
                              />
                              <p className="text-[7px] xs:text-sm px-1 text-tertiary">
                                {fetchSingleRecord(
                                  selectedChat?.ad,
                                  "add location"
                                )?.value?.substring(0, 16) + "..."}
                              </p>
                            </div>
                          </div>
                          {/* cardd */}
                          <div className="mx-0.5 max-w-[8rem] flex flex-col items-center justify-end">
                            <div className="items-center ml-[10px] xs:ml-0 pl-1 pt-1.5 mr-5 mb-2">
                              <p className="text-[10px] xs:text-xs px-1 text-tertiary">
                                {t("posted")}
                              </p>
                              <p className="text-[8px] xs:text-xs font-semibold px-1">
                                {/* {calculateTimeDifference(
                                  selectedChat?.ad[0]?.created_at
                                )} */}
                                {TimeAgo(lang, selectedChat?.ad[0]?.created_at)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </button>

                    <div
                      ref={messageContainerRef}
                      className="flex flex-col h-full overflow-x-auto scrollbar-hide mb-4"
                    >
                      <div className="flex flex-col scrollbar-hide h-full">
                        {messages?.map((message, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-12 gap-y-2"
                          >
                            {message?.From === userId ? (
                              <div className="col-start-6 col-end-13 p-3 rounded-lg">
                                <div className="flex items-center justify-start flex-row-reverse">
                                  {handleMessagesCheckbox == true ? (
                                    <Checkbox
                                      className={`${
                                        lang === "ar" ? "mr-2 " : ""
                                      }`}
                                      onChange={(e) =>
                                        HandleMessageCheckBoxFun(e, message)
                                      }
                                    />
                                  ) : null}
                                  <div className="flex flex-col gap-4">
                                    {!message?.Attachment
                                      ? renderMessage(message?.Message, "from")
                                      : renderMedia(
                                          message?.Attachment,
                                          "from"
                                        )}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="col-start-1 col-end-8 p-2 rounded-lg">
                                <div className="flex flex-row items-center">
                                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-lightPrimary flex-shrink-0">
                                    {selectedChat?.profilePicture ? (
                                      <img
                                        src={selectedChat?.profilePicture}
                                        alt="Profile"
                                        className="w-full h-full rounded-full"
                                      />
                                    ) : (
                                      selectedChat?.userName
                                        ?.charAt(0)
                                        ?.toUpperCase()
                                    )}
                                  </div>
                                  <div className="flex flex-col gap-4">
                                    {!message?.Attachment
                                      ? renderMessage(message?.Message, "to")
                                      : renderMedia(message?.Attachment, "to")}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    {blockStatus == false ? (
                      <div className="flex flex-col">
                        {/* Show Preview Files */}
                        {filePreviews.length > 0 && (
                          <div className="flex flex-wrap border shadow-lg bg-slate-100  w-full mb-2">
                            {filePreviews.map((filePreview, index) => (
                              <div key={index} className="opacity-50  mb-1">
                                <div className="relative items-center justify-center mx-2 my-1 border-dotted border-2 border-indigo-400">
                                  <div className="relative h-20 w-20">
                                    {filePreview.startsWith("data:image") && (
                                      <img
                                        src={filePreview}
                                        alt={`File Preview ${index}`}
                                      />
                                    )}
                                    {filePreview.startsWith("data:video") && (
                                      <div className="flex items-center justify-center h-full w-full">
                                        <FontAwesomeIcon
                                          icon={faVideo}
                                          size="3x"
                                        />
                                      </div>
                                    )}
                                    {filePreview.startsWith("data:audio") && (
                                      <audio controls>
                                        <source
                                          src={filePreview}
                                          type={selectedFiles[index].type}
                                        />
                                        {t(
                                          "your_browser_does_not_support_the_audio_tag"
                                        )}
                                      </audio>
                                    )}
                                    {filePreview.startsWith(
                                      "data:application/pdf"
                                    ) && (
                                      <div className="flex items-center justify-center h-full w-full">
                                        <FontAwesomeIcon
                                          icon={faFile}
                                          size="3x"
                                        />
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    className="delete-icon bg-white border border-gray-600 rounded-full w-6 absolute top-0 right-0"
                                    onClick={() => handleDeleteFile(index)}
                                  >
                                    <FontAwesomeIcon icon={faTimes} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        {/* End Show Preview Files */}
                        <div className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-2">
                          <div>
                            <input
                              type="file"
                              ref={fileInputRef}
                              style={{ display: "none" }}
                              onChange={handleFileInputChange}
                              accept="image/*, video/*, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                              multiple
                            />
                            <button
                              className="flex items-center justify-center text-gray-400 hover:text-gray-600"
                              onClick={handleAttachedFiles}
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                                />
                              </svg>
                            </button>
                          </div>
                          <div>
                            <button
                              className="flex items-center ml-2 pl-1 justify-center text-gray-400 hover:text-gray-600"
                              onClick={handleSendLocation}
                            >
                              <FontAwesomeIcon icon={faSolidLocationDot} />
                            </button>
                          </div>
                          <div className="flex-grow ml-4">
                            <div className="relative w-full">
                              <textarea
                                type="text"
                                className="flex w-full border rounded-xl focus:outline-none focus:border-indigo-300 pl-4 pr-4 h-10 pt-[6px]"
                                rows={2}
                                style={{ resize: "none" }}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleSendClick();
                                  }
                                }}
                              />
                            </div>
                          </div>
                          <div className="ml-4">
                            <button
                              onClick={handleSendClick}
                              className="flex items-center justify-center bg-primary text-white px-4 py-2 flex-shrink-0 rounded-xl transition-all duration-300 ease-in-out border-0 focus:outline-none hover:bg-white hover:text-primary hover:border-2 hover:border-primary"
                              dir={lang === "ar" ? "ltr" : "rtl"}
                            >
                              <span>{t("send")}</span>
                              <span className="ml-2">
                                <svg
                                  className="w-4 h-4 transform rotate-45 -mt-px"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                  />
                                </svg>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : blockStatus && allBlockInfo == "me" ? (
                      <div className="text-center text-[#DEDEDE] text-xs sm:text-sm">
                        {t(
                          "you_had_previously_blocked_this_user_consider_unblocking_them_if_you_would_like_to_message_them"
                        )}
                      </div>
                    ) : (
                      <div className="text-center text-[#DEDEDE] text-xs sm:text-sm">
                        {t(
                          "you_had_previously_blocked_by_this_user_consider_unblocking_them_if_you_would_like_to_message_them"
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col flex-auto h-full py-6 px-2">
                  <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl border-2 h-full p-4 items-center justify-center">
                    <img
                      src={empty_chat}
                      alt="Your Alt Text"
                      className="h-80 w-80"
                    />
                  </div>
                </div>
              )}
              {/* Selected Chat Div Start */}

              {/* End Show message div */}
            </div>
          </div>
        </ContainerFluid>
      ) : (
        <ContainerFluid className="my-4">
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit Chat</title>
          </HeaderHelmet>
          <div className="flex h-[86vh] antialiased text-gray-800">
            <div className="flex flex-row h-full scrollbar-hide w-full overflow-x-hidden">
              <div className="flex flex-col border-2 rounded-2xl mt-6 px-1 scrollbar-hide w-80 bg-white flex-shrink-0">
                <div className="flex flex-row items-center border-b border-gray-300 justify-center py-4 w-full mb-4">
                  <div className="flex items-center">
                    <span className="font-bold text-2xl">{t("all_chats")}</span>
                    <span className=" bg-gray-100 rounded-full px-2  ml-2">
                      {filteredChatData?.length || chatData?.data?.length === 0}
                    </span>
                  </div>
                </div>
                <p
                  className={
                    isSocketConnected
                      ? "text-primary text-sm text-center"
                      : "text-red-500 text-sm text-center"
                  }
                >
                  {isSocketConnected ? t("connected") : t("disconnected")}
                </p>
                <input
                  type="text"
                  className="w-full rounded-full mb-4 py-[8px] px-[20px] bg-lightGray"
                  value={searchTerm}
                  onChange={chatData?.data ? handleChange : undefined}
                  placeholder={t("search_here")}
                />

                <div className="flex flex-col h-[65vh] mb-6">
                  <div className="flex flex-col space-y-1 scrollbar-hide -mx-1  overflow-y-auto">
                    {(filteredChatData || chatData?.data)
                      ?.sort((a, b) =>
                        new Date(a.lastchat[0]?.messagetime) >
                        new Date(b.lastchat[0]?.messagetime)
                          ? -1
                          : 1
                      )
                      .map(
                        (chat, index) => (
                          console.log("newchat", chat),
                          (
                            <button
                              key={index}
                              // className="flex flex-row items-center hover:bg-lightPrimary rounded-xl p-4"
                              className={`flex flex-row items-center rounded-xl p-4 ${
                                selectedChatIndex === index
                                  ? "bg-lightPrimary"
                                  : "hover:bg-lightPrimary"
                              }`}
                              onClick={() =>
                                handleSpecificClick(
                                  chat.to,
                                  chat.refid,
                                  chat,
                                  index
                                )
                              }
                            >
                              {chat.user[0]?.profilePicture ? (
                                <img
                                  src={chat.user[0]?.profilePicture}
                                  className={`flex bg-contain h-12 w-10 bg-indigo-200 rounded ${
                                    lang === "ar" ? "ml-2 " : ""
                                  }`}
                                  alt="user"
                                />
                              ) : (
                                <div
                                  className={`${
                                    lang === "ar" ? "ml-2 " : ""
                                  } flex items-center justify-center w-10 h-12 bg-primary rounded text-white`}
                                >
                                  {chat.user[0]?.name?.charAt(0)}
                                </div>
                              )}
                              <div className="flex justify-between flex-grow ml-3">
                                <div
                                  className="flex flex-col text-left"
                                  dir={lang === "ar" ? "ltr" : ""}
                                >
                                  {/* border black */}

                                  <p
                                    className={`${
                                      lang === "ar" ? "text-right" : "text-left"
                                    }  text-sm font-bold`}
                                    dir={lang === "ar" ? "rtl" : ""}
                                  >
                                    {getTranslatedValue(
                                      lang,
                                      fetchSingleRecord(chat.ad, "title"),
                                      "value"
                                    ).length > 15
                                      ? getTranslatedValue(
                                          lang,
                                          fetchSingleRecord(chat.ad, "title"),
                                          "value"
                                        ).substring(0, 15) + "..."
                                      : // ? fetchSingleRecord(
                                        //   chat.ad,
                                        //   "title"
                                        // )?.value.substring(0, 15) + "..."
                                        getTranslatedValue(
                                          lang,
                                          fetchSingleRecord(chat.ad, "title"),
                                          "value"
                                        )}
                                  </p>

                                  <p
                                    className={`
                                  ${
                                    lang === "ar" ? "text-right" : "text-left"
                                  } text-sm font-medium whitespace-nowrap overflow-hidden overflow-ellipsis`}
                                  >
                                    {chat.user[0]?.name.length > 15
                                      ? chat.user[0]?.name.substring(0, 15) +
                                        "..."
                                      : chat.user[0]?.name}
                                  </p>
                                  <p
                                    className={`text-xs font-normal  ${
                                      lang === "ar" ? "text-right" : "text-left"
                                    }`}
                                  >
                                    {chat?.lastchat[0]?.message?.length > 15
                                      ? chat?.lastchat[0]?.message?.substring(
                                          0,
                                          15
                                        ) + "..."
                                      : chat?.lastchat[0]?.message}
                                  </p>
                                </div>

                                <p className="text-xs font-normal whitespace-nowrap overflow-hidden overflow-ellipsis text-gray-400">
                                  {/* { calculateTimeDifference(
                                chat?.lastchat[0]?.messagetime
                              )} */}
                                  {TimeAgo(lang, chat?.lastchat[0].messagetime)}
                                </p>
                              </div>
                            </button>
                          )
                        )
                      )}
                  </div>
                </div>
              </div>
              {/* show message div */}
              {isLoading && (
                <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-gray-900 bg-opacity-50">
                  {/* <Hourglass
                    visible={true}
                    height="80"
                    width="80"
                    ariaLabel="hourglass-loading"
                    wrapperStyle={{}}
                    wrapperClass=""
                    colors={["#A2B615", "#A2B615"]}
                  /> */}
                  <Loader />
                </div>
              )}
              {selectedChat ? (
                <div className="flex flex-col flex-auto h-full pt-6 px-2 ">
                  <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl border-2 h-full px-4 py-3">
                    {/* upper div start in chat side */}
                    <div
                      className={`relative flex items-center h-16 w-full pb-2 justify-between`}
                    >
                      <div className="flex">
                        <div
                          className={`${
                            lang === "ar" ? "ml-2" : ""
                          } flex items-center justify-center text-xl font-bold mr-2 h-10 w-10 bg-lightPrimary`}
                        >
                          {selectedChat?.profilePicture ? (
                            <img
                              src={selectedChat?.profilePicture}
                              alt="Profile"
                              className="w-full h-full rounded"
                            />
                          ) : (
                            selectedChat?.userName?.charAt(0)?.toUpperCase()
                          )}
                        </div>

                        <div className="">
                          <p className="text-2xl font-semibold ">
                            {selectedChat?.userName}
                          </p>
                          {/* <p className="text-xs font-semibold ">
                            {typingStatus ? ("typing...") : (null)}

                          </p> */}
                          <div className="flex pt-0.5">
                            {/* <div
                            className=" bg-green-500 rounded-full h-2 w-2 bottom-0 left-6 mt-1.5"
                            title="Online"
                          ></div>
                          <p className="text-xs font-semibold ml-2">online</p> */}
                            {/* Reload button */}
                          </div>
                        </div>
                      </div>
                      {/* <div className={`${lang === "ar" ? "float:left; " : ""} absolute right-1 border border-black `}> */}
                      <div>
                        {handleDeleteMessageId.length > 0 ? (
                          <button
                            className="w-[25px] p-0 h-6 ml-2"
                            onClick={deleteMessageApiFun}
                          >
                            {!deleteMesgLoader ? (
                              <DeleteOutlined
                                className={` text-[red] text-[20px]`}
                              />
                            ) : (
                              <Loader width={16} height={16} color={"red"} />
                            )}
                          </button>
                        ) : null}

                        <button
                          className="ml-2 text-sm text-lightPrimary hover:text-primary focus:text-primary cursor-pointer"
                          onClick={() =>
                            handleReloadChat(
                              selectedChat?.to,
                              selectedChat?.refid
                            )
                          }
                        >
                          <FontAwesomeIcon icon={faRotateRight} />
                        </button>
                        <PositionedMenu
                          className="border border-black"
                          openRenameModel={openRenameModel}
                          buttonContent={
                            <FontAwesomeIcon
                              icon={faEllipsisVertical}
                              className="w-4 h-4"
                            />
                          }
                          items={menuItems}
                        />
                      </div>
                    </div>

                    {/* upper div end in chat side */}
                    <button className="grid place-items-center  w-full">
                      <Link
                        to={`/ad/${selectedChat?.refid}`}
                        className="h-fit-content"
                      >
                        <div className="min-h-[5rem] w-full shadow-md mt-2 flex">
                          <div
                            className={`${
                              lang === "ar" ? "ml-2" : ""
                            } mr-2 grid place-items-center mx-0.5 w-[6rem] p-1`}
                          >
                            <img
                              src={
                                fetchSingleRecord(
                                  selectedChat?.ad,
                                  "add pictures"
                                )
                                  ? fetchSingleRecord(
                                      selectedChat?.ad,
                                      "add pictures"
                                    )?.value?.split(",")[0]
                                  : ``
                              }
                              className="flex bg-contain h-16 w-[6rem]  bg-indigo-200 rounded"
                              alt="ad"
                            />
                          </div>
                          <div className=" mx-0.5 w-[14rem]">
                            <div className="pl-1 pt-1.5">
                              {/* <p className="text-base font-bold px-1 text-left">
                                {
                                  fetchSingleRecord(selectedChat.ad, "title")
                                    ?.value
                                }
                              </p> */}
                              <p
                                className={` ${
                                  lang === "ar" ? "text-right" : ""
                                } text-base font-bold px-1 text-left `}
                                dir={lang === "ar" ? "rtl" : ""}
                              >
                                {
                                  fetchSingleRecord(selectedChat?.ad, "title")
                                    ?.value.length > 20
                                    ? getTranslatedValue(
                                        lang,
                                        fetchSingleRecord(
                                          selectedChat?.ad,
                                          "title"
                                        ),
                                        "value"
                                      ).substring(0, 20) + "..."
                                    : getTranslatedValue(
                                        lang,
                                        fetchSingleRecord(
                                          selectedChat?.ad,
                                          "title"
                                        ),
                                        "value"
                                      ).substring(0, 15) + "..."
                                  // ?.value
                                }
                              </p>
                            </div>
                            <div className=" pl-1 pt-1">
                              <p
                                className={`${
                                  lang === "ar" ? "text-right" : ""
                                } text-xs font-bold px-1 text-left`}
                              >
                                {fetchSingleRecord(
                                  selectedChat?.ad,
                                  "price"
                                ) ? (
                                  <span
                                    className={`${
                                      lang === "ar" ? "ml-1" : ""
                                    } mr-1`}
                                  >
                                    {t("aed")}
                                  </span>
                                ) : (
                                  ""
                                )}
                                {
                                  fetchSingleRecord(selectedChat?.ad, "price")
                                    ?.value
                                }
                              </p>
                            </div>
                            <div
                              className={`${
                                lang === "ar" ? "justify-end" : ""
                              } flex items-start pl-1 pt-1`}
                              dir={lang === "ar" ? "ltr" : ""}
                            >
                              <FontAwesomeIcon
                                icon={faSolidLocationDot}
                                className="pl-1 text-tertiary"
                              />
                              <p className={` text-sm px-1 text-tertiary`}>
                                {fetchSingleRecord(
                                  selectedChat?.ad,
                                  "add location"
                                )
                                  ?.value?.split("_")[0]
                                  ?.substring(0, 16) + "..."}
                              </p>
                            </div>
                          </div>
                          <div className="mx-0.5 w-[5rem] flex flex-col justify-end">
                            <div className="items-center pl-1 pt-1.5 mb-2">
                              <p className="text-xs px-1 text-tertiary">
                                {t("posted")}
                              </p>
                              <p className="text-xs font-semibold px-1">
                                {/* {calculateTimeDifference(
                                  selectedChat?.ad[0]?.created_at
                                )} */}
                                {TimeAgo(lang, selectedChat?.ad[0]?.created_at)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </button>

                    <div
                      ref={messageContainerRef}
                      className="flex flex-col h-full overflow-x-auto scrollbar-hide mb-4"
                    >
                      <div className="flex flex-col scrollbar-hide h-full">
                        {messages?.map((message, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-12 gap-y-2"
                          >
                            {message?.From === userId ? (
                              <div
                                className={`col-start-6 col-end-13 p-3 rounded-lg`}
                              >
                                <div className="flex items-center justify-start flex-row-reverse">
                                  {handleMessagesCheckbox == true ? (
                                    <Checkbox
                                      className={`${
                                        lang === "ar" ? "mr-2 " : ""
                                      }`}
                                      onChange={(e) =>
                                        HandleMessageCheckBoxFun(e, message)
                                      }
                                    />
                                  ) : null}
                                  <div className="flex flex-col gap-4">
                                    {!message?.Attachment
                                      ? renderMessage(message?.Message, "from")
                                      : renderMedia(
                                          message?.Attachment,
                                          "from"
                                        )}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="col-start-1 col-end-8 p-3  rounded-lg">
                                <div className="flex flex-row items-center">
                                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-lightPrimary flex-shrink-0">
                                    {selectedChat?.profilePicture ? (
                                      <img
                                        src={selectedChat?.profilePicture}
                                        alt="Profile"
                                        className="w-full h-full rounded-full"
                                      />
                                    ) : (
                                      selectedChat?.userName
                                        ?.charAt(0)
                                        ?.toUpperCase()
                                    )}
                                  </div>
                                  <div className="flex flex-col gap-4">
                                    {!message?.Attachment
                                      ? renderMessage(message?.Message, "to")
                                      : renderMedia(message?.Attachment, "to")}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    {blockStatus == false ? (
                      <div className="flex flex-col">
                        {/* Show Preview Files */}
                        {filePreviews.length > 0 && (
                          <div className="flex flex-wrap border shadow-lg bg-slate-100  w-full mb-2">
                            {filePreviews.map((filePreview, index) => (
                              <div key={index} className="opacity-50  mb-1">
                                <div className="relative items-center justify-center mx-2 my-1 border-dotted border-2 border-indigo-400">
                                  <div className="relative h-20 w-20">
                                    {filePreview.startsWith("data:image") && (
                                      <img
                                        src={filePreview}
                                        alt={`File Preview ${index}`}
                                      />
                                    )}
                                    {filePreview.startsWith("data:video") && (
                                      <div className="flex items-center justify-center h-full w-full">
                                        <FontAwesomeIcon
                                          icon={faVideo}
                                          size="3x"
                                        />
                                      </div>
                                    )}
                                    {filePreview.startsWith("data:audio") && (
                                      <audio controls>
                                        <source
                                          src={filePreview}
                                          type={selectedFiles[index].type}
                                        />
                                        {t(
                                          "your_browser_does_not_support_the_audio_tag"
                                        )}
                                      </audio>
                                    )}
                                    {filePreview.startsWith(
                                      "data:application/pdf"
                                    ) && (
                                      <div className="flex items-center justify-center h-full w-full">
                                        <FontAwesomeIcon
                                          icon={faFile}
                                          size="3x"
                                        />
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    className="delete-icon bg-white border border-gray-600 rounded-full w-6 absolute top-0 right-0"
                                    onClick={() => handleDeleteFile(index)}
                                  >
                                    <FontAwesomeIcon icon={faTimes} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        {/* End Show Preview Files */}
                        <div className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-3">
                          <div>
                            <input
                              type="file"
                              ref={fileInputRef}
                              style={{ display: "none" }}
                              onChange={handleFileInputChange}
                              ccept="image/*, video/*, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                              multiple
                            />
                            <button
                              className="flex items-center justify-center text-gray-400 hover:text-gray-600"
                              onClick={handleAttachedFiles}
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                                />
                              </svg>
                            </button>
                          </div>
                          <div>
                            <button
                              className="flex items-center ml-2 pl-1 justify-center text-gray-400 hover:text-gray-600"
                              onClick={handleSendLocation}
                            >
                              <FontAwesomeIcon icon={faSolidLocationDot} />
                            </button>
                          </div>
                          <div className="flex-grow ml-4">
                            <div className="relative w-full">
                              <textarea
                                type="text"
                                className="flex w-full border rounded-xl focus:outline-none focus:border-indigo-300 pl-4 pr-4 h-10 pt-[6px]"
                                rows={2}
                                style={{ resize: "none" }}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyUp={() => setTypingStatus(false)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleSendClick();
                                  } else {
                                    setTypingStatus(true);
                                  }
                                }}
                              />
                            </div>
                          </div>

                          <div className="ml-4">
                            <button
                              onClick={handleSendClick}
                              className={`flex items-center justify-center bg-primary text-white px-4 py-1 flex-shrink-0 rounded-xl transition-all duration-300 ease-in-out border-0 focus:outline-none hover:bg-white hover:text-primary hover:border-2 hover:border-primary`}
                              dir={lang === "ar" ? "ltr" : "rtl"}
                            >
                              <span>{t("send")}</span>
                              <span
                                className={`${
                                  lang === "ar" ? "ml-2" : ""
                                } mr-2 `}
                              >
                                <svg
                                  className="w-4 h-4 transform rotate-45 -mt-px"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                  />
                                </svg>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : blockStatus && allBlockInfo == "me" ? (
                      <div className="text-center text-[#DEDEDE] text-xs sm:text-sm">
                        {t(
                          "you_had_previously_blocked_this_user_consider_unblocking_them_if_you_would_like_to_message_them"
                        )}
                      </div>
                    ) : (
                      <div className="text-center text-[#DEDEDE] text-xs sm:text-sm">
                        {t(
                          "you_had_previously_blocked_by_this_user_consider_unblocking_them_if_you_would_like_to_message_them"
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col flex-auto h-full py-1 px-2">
                  <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl border-2 h-full p-4 items-center justify-center">
                    <img
                      src={empty_chat}
                      alt="Your Alt Text"
                      className="w-96 h-80"
                    />
                    {/* <p className="font-semibold text-xl pt-5">
                      {t("looks_like_you_don’t_have_any_chat_messages_yet")}
                    </p> */}
                    {chatData?.data && chatData?.data?.length > 0 ? (
                      <p p className="font-semibold text-xl pt-5">
                        {t("please_select_a_chat_to")}
                      </p>
                    ) : (
                      <p className="font-semibold text-xl pt-5">
                        {t("looks_like_you_don’t_have_any_chat_messages_yet")}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {/* End Show message div */}
            </div>
          </div>
        </ContainerFluid>
      )}
      {selectedImage && (
        <ImageViewer
          visible={visibleImage}
          setVisible={setImageVisible}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />
      )}

      {isLocationModalOpen && (
        <Modal
          open={isLocationModalOpen}
          onOk={handleOk}
          onCancel={handleLocationModalCancel}
          okButtonProps={{
            style: { backgroundColor: "#a2b615", borderColor: "#a2b615" },
          }}
          // footer={null}
        >
          {/* <LocationPicker onLocationSelect={handleLocationSelect} /> */}
          {isLocationModalOpen && (
            <LocationPicker
              handleLocationSelect={handleLocationSelect}
              className="w-full mt-8 hover:border-primary placeholder:font-Montserrat border border-gray-200 focus:border-primary outline-none py-2 px-3"
            />
          )}
          {/* <div>
            <Button onClick={handleLocationModalCancel}>Cancel</Button>
            <Button className="bg-[#a2b615] text-white" onClick={handleOk}>OK</Button>
          </div> */}
        </Modal>
      )}
      {/* block and delete message modal */}
      <DeleteMessagePermission
        isOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        actionType={actionType}
        setBlockStatusFun={setBlockStatusFun}
        handleBlockToid={handleBlockToid}
        handleConfirm={handleConfirmAction}
        handleCancel={handleCancelAction}
        getSideChats={getAllChats}
        setMessages={setMessages}
        setSelectedChat={setSelectedChat}
        SetAllBlockInfoState={SetAllBlockInfoState}
      />
      {/* block and delete message modal */}
    </>
  );
};

export default Chats;
