import React, { useEffect, useState } from "react";
import "./showWhoReported.css";
import { Modal } from "antd";
import { GetWhoReported } from "../../Generaic functions/apis/AdsApis";
import moment from "moment";
import Loader from "../../../../components/UI/Loader";

const ShowWhoReportedModal = ({ showModal, handleCancel, id }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetWhoReportedDetails();
  }, []);
  async function GetWhoReportedDetails() {
    setLoading(true);
    let result = await GetWhoReported(id);
    if (result) {
      setData(result?.data[0]?.Reports);
      console.log("who reported?", result);
    }
    setLoading(false);
  }
  return (
    <Modal open={showModal} onCancel={handleCancel} footer={null} width={700}>
      <div style={{ paddingTop: "40px" }}>
        <div className="ReportedModalTableModal">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Report</th>
                <th>Priority</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody className="scrollable-body">
              {!loading ? (
                data?.length > 0 ? (
                  data?.map((items, index) => {
                    return (
                      <tr key={index}>
                        <td>{items?.createdBy?.name || "---"}</td>
                        <td>{items?.message || "---"}</td>
                        <td>{items?.type || "---"}</td>
                        <td>
                          {moment(items?.createdAt)?.format("DD/MM/YYYY") ||
                            "---"}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={"4"}>
                      <span className="text-lg text-gray-400">No Data</span>
                    </td>
                  </tr>
                )
              ) : (
                <tr>
                  <td colSpan={"4"}>
                    <Loader width={30} height={30} />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
};

export default ShowWhoReportedModal;
