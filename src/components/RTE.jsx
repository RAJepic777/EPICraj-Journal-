import React from 'react'
import {Editor } from '@tinymce/tinymce-react';
import {Controller } from 'react-hook-form';


export default function RTE({name, control, label, defaultValue =""}) {
  const apiKey = import.meta.env.VITE_TINYMCE_API_KEY;

  return (
    <div className='w-full'> 
    {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

   {apiKey ? (
      <Controller
      name={name || "content"}
      control={control}
      render={({field: {onChange}}) => (
        <Editor
        apiKey={apiKey}
        initialValue={defaultValue}
        init={{
            height: 500,
            menubar: true,
            skin: "oxide-dark",
            content_css: "dark",
            plugins: [
                "image",
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
                "anchor",
            ],
            toolbar:
            "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; background-color:#111827; color:#e5e7eb; }"
        }}
        onEditorChange={onChange}
        />
      )}
      />
    ) : (
      <p role="alert" className="rounded border border-amber-400 bg-amber-50 p-3 text-amber-900">
        TinyMCE Cloud requires an API key. Create one at{" "}
        <a
          href="https://www.tiny.cloud/auth/signup/"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          Tiny Cloud
        </a>
        , set <code>VITE_TINYMCE_API_KEY</code> in your <code>.env</code>, and restart the dev server.
      </p>
    )}

     </div>
  )
}

