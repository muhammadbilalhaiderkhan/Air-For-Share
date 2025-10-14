import React, { useState, useEffect } from "react";
import { db, doc, setDoc, getDoc, deleteDoc } from "../config/firebase";
import { Button, message, Spin } from "antd";
import { SaveOutlined, DeleteOutlined } from "@ant-design/icons";

function TextComp() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  // Load text from Firestore
  useEffect(() => {
    const getData = async () => {
      try {
        const docRef = doc(db, "data", "text");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setText(docSnap.data().text || "");
        }
      } catch (error) {
        message.error("⚠️ Failed to load saved text.");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  // Save text to Firestore
  const addData = async () => {
    try {
      await setDoc(doc(db, "data", "text"), { text });
      message.success("✅ Text saved successfully!");
    } catch (error) {
      message.error("❌ Failed to save text.");
    }
  };

  // Clear Firestore & local text
  const clearData = async () => {
    try {
      await deleteDoc(doc(db, "data", "text"));
      setText("");
      message.info("🧹 Text cleared.");
    } catch (error) {
      message.error("⚠️ Failed to clear text.");
    }
  };

  return (
    <div className="flex-1 p-8 bg-white/60 rounded-2xl backdrop-blur-md shadow-md border border-white/30">
      <h1 className="text-3xl font-bold text-indigo-700 mb-2">Text Sharing</h1>
      <p className="text-gray-500 mb-4">Type, edit, and instantly share your thoughts below.</p>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <Spin size="large" />
        </div>
      ) : (
        <>
          <textarea
            className="w-full h-48 p-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800 resize-none shadow-sm"
            placeholder="Type something here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <div className="flex justify-end gap-3 mt-4">
            <Button
              icon={<DeleteOutlined />}
              onClick={clearData}
              danger
              className="hover:border-red-400"
            >
              Clear
            </Button>

            <Button
              icon={<SaveOutlined />}
              type="primary"
              onClick={addData}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              Save
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default TextComp;
