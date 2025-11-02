import React, { useEffect, useRef } from "react";
import QuillEditor from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./texteditor.css";
const TextEditor = ({ lang, setBodyText, setBodyError, initValue }) => {
  const HandleChange = (event) => {
    setBodyError(true);
    setBodyText(event);
  };

  return (
    <div>
      <QuillEditor
        theme="snow"
        value={initValue ? initValue : ""}
        onChange={HandleChange}
        className={lang === "ar" ? "myCustomEditor" : ""}
      />
    </div>
  );
};

export default TextEditor;

// import React, { useEffect, useRef } from "react";
// import { Editor } from "@tinymce/tinymce-react";

// const TextEditor = ({ lang, setBodyText, setBodyError, initValue }) => {
//   const editorRef = useRef(null);

//   const HandleFocus = () => {
//     const iframe = editorRef.current.editorContainer.querySelector("iframe");
//     if (iframe) {
//       const editor = iframe.contentDocument.querySelector(".tox-tinymce");
//       if (editor) {
//         editor.style.border = "2px solid black"; // Change border color on focus
//       }
//     }
//   };

//   const HandleChange = (event) => {
//     event.stopPropagation();
//     if (editorRef.current) {
//       setBodyError(true);
//       setBodyText(`${editorRef.current.getContent()}`);
//     }
//   };
//   useEffect(() => {
//     console.log("val", initValue);
//   }, [initValue]);

//   return (
//     <div>
//       <Editor
//         apiKey="6ffx1o7vqvwail8c62ojgzdq71l4t6vjy05k66yrwkx5a8ol"
//         onInit={(evt, editor) => (editorRef.current = editor)}
//         onFocus={HandleFocus}
//         onChange={HandleChange}
//         initialValue={initValue ? initValue : ""}
//         // initialValue="<p>This is the initial content of the editor.</p>"
//         init={{
//           height: 200,
//           language: lang ? lang : "en",
//           menubar: false,
//           plugins: [
//             "advlist",
//             "autolink",
//             "lists",
//             "link",
//             "image",
//             "charmap",
//             "preview",
//             "anchor",
//             "searchreplace",
//             "visualblocks",
//             "code",
//             "fullscreen",
//             "insertdatetime",
//             "media",
//             "table",
//             "code",
//             "help",
//             "wordcount",
//           ],
//           toolbar:
//             "undo redo | blocks | " +
//             "bold italic forecolor | alignleft aligncenter " +
//             "alignright alignjustify | bullist numlist outdent indent | " +
//             "removeformat | help",
//           content_style:
//             "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
//         }}
//       />
//     </div>
//   );
// };

// export default TextEditor;
