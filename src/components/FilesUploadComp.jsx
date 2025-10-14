import React, { useState, useRef, useEffect } from "react";
import {
  Button,
  List,
  message,
  Typography,
  Space,
  Spin,
} from "antd";
import { SaveOutlined, DeleteOutlined } from "@ant-design/icons";
import { db, doc, setDoc, getDoc, deleteDoc } from "../config/firebase";

const { Title, Text } = Typography;

export default function FileUpload() {
  const [files, setFiles] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileInput = useRef(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const docRef = doc(db, "data", "image");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setImageUrls(data.urls || []);
        }
      } catch (err) {
        message.error("Failed to load images from Firestore.");
      }
    };

    fetchImages();
  }, []);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files).slice(0, 2);
    setFiles(selected);
  };

  const handleSave = async () => {
    if (files.length === 0) return message.warning("⚠️ No files selected");

    try {
      setLoading(true);
      const uploadedUrls = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "First_Try");
        formData.append("cloud_name", "djsz4wyji");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/djsz4wyji/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
        } else {
          message.error(`❌ Failed to upload ${file.name}`);
        }
      }

      if (uploadedUrls.length > 0) {
        await setDoc(doc(db, "data", "image"), { urls: uploadedUrls });
        setImageUrls(uploadedUrls);
        message.success("✅ Files uploaded and saved to Firestore!");
      }
    } catch (err) {
      message.error("❌ Upload failed: " + err.message);
    } finally {
      setLoading(false);
      setFiles([]);
    }
  };

  const handleClear = async () => {
    try {
      await deleteDoc(doc(db, "data", "image"));
      setFiles([]);
      setImageUrls([]);
      message.info("🧹 All files and Firestore data cleared");
    } catch (err) {
      message.error("⚠️ Failed to clear Firestore data");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-100 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl bg-white/60 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl p-8">
        <Title level={2} className="text-indigo-800 text-center mb-8">
          Air for Share – Upload Files
        </Title>

        {imageUrls.length > 0 && (
          <div className="mb-6">
            <p className="text-gray-600 mb-2">Uploaded Image Preview:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {imageUrls.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Uploaded ${index + 1}`}
                  className="rounded-xl shadow-md w-full object-cover hover:scale-105 transition-transform duration-300"
                />
              ))}
            </div>

            <Button
              icon={<DeleteOutlined />}
              onClick={handleClear}
              className="mt-4 text-gray-500 hover:text-red-600 border border-gray-300 hover:border-red-400 transition-all"
            >
              Clear Uploaded Images
            </Button>
          </div>
        )}

        <p className="text-gray-500 mb-3">Upload your files below (max 2):</p>

        <div
          onClick={() => fileInput.current.click()}
          className="w-full h-48 border-2 border-dashed border-indigo-300 rounded-xl bg-white/50 hover:bg-indigo-50 cursor-pointer flex flex-col justify-center items-center transition-all mb-4"
        >
          {files.length === 0 ? (
            <p className="text-indigo-500 text-lg">
              Drag & drop or <span className="font-semibold underline">Browse</span>
            </p>
          ) : (
            <List
              bordered
              className="w-full bg-white rounded-lg"
              dataSource={files}
              renderItem={(fileItem, i) => (
                <List.Item
                  actions={[
                    <Button
                      key={i}
                      type="text"
                      danger
                      onClick={() => setFiles(files.filter((_, x) => x !== i))}
                    >
                      X
                    </Button>,
                  ]}
                >
                  <Space>
                    <span className="text-xl">📎</span>
                    <div className="max-w-[200px] overflow-hidden">
                      <Text
                        strong
                        className="block truncate"
                        title={fileItem.name}
                      >
                        {fileItem.name}
                      </Text>
                      <Text type="secondary">
                        {(fileItem.size / 1024 / 1024).toFixed(2)} MB
                      </Text>
                    </div>
                  </Space>
                </List.Item>
              )}
            />
          )}
          <input
            ref={fileInput}
            type="file"
            multiple
            hidden
            onChange={handleFileChange}
          />
        </div>

        {files.length > 0 && (
          <div className="flex justify-end gap-3">
            <Button
              icon={<SaveOutlined />}
              onClick={handleSave}
              type="primary"
              loading={loading}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              Save
            </Button>
            <Button
              icon={<DeleteOutlined />}
              onClick={handleClear}
              danger
              disabled={loading}
            >
              Clear All
            </Button>
          </div>
        )}

        {loading && (
          <div className="mt-6 text-center">
            <Spin size="large" />
            <p className="text-gray-500 mt-2">Uploading...</p>
          </div>
        )}
      </div>
    </div>
  );
}
