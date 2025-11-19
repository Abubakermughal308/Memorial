import { Backdrop, Button, CircularProgress, Switch } from "@mui/material";
import { Ellipsis, Eye, Folder, Image, ImagesIcon, Plus, Trash } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";

const Gallery = ({ textColor, pageColor, reload }) => {
  const [galleryEnabled, setGalleryEnabled] = useState(false);
  const [gallery, setGallery] = useState("Gallery");
  const [folder, setFolder] = useState([]);
  const [images, setImages] = useState([]);
  
  
  const imgRef = useRef(null);
  useEffect(() => {
    getGalleryData();
    getStoredFolder();
    getStoredImages();
  }, []);

  useEffect(() => {
    if (!reload) {
      localStorage.setItem("folder", JSON.stringify(folder));
    }
  }, [folder]);

  useEffect(() => {
    if (!reload) localStorage.setItem("GalleryImages", JSON.stringify(images));
  }, [images]);

useEffect(()=>{
 
   if (!reload) {
    storeGalleryEnabled();
   }
 
},[gallery, galleryEnabled])








  const handleUpdatedFolder = (e, f) => {
    setFolder(
      folder.map((task) =>
        task.id === f.id
          ? {
              ...task,
              name: e.target.value,
            }
          : task
      )
    );
  };
  const AddGalleryTask = () => {
    const newTask = {
      id: Date.now(),
      name: "New Folder",
    };
    setFolder((prevTasks) => [...prevTasks, newTask]);
  };
  const deleteGalleryTask = (id) => {
    const updatedTasks = folder.filter((task) => task.id !== id);
    setFolder(updatedTasks);
  };
  const storeGalleryEnabled = useCallback(() => {
    const GalleryData = {
      gallery : gallery,
      galleryEnabled : galleryEnabled
    }
   if (GalleryData) {
     localStorage.setItem("GalleryData", JSON.stringify(GalleryData));
   }
  }, [gallery , galleryEnabled]);
  const getGalleryData = useCallback(() => {
    const galleryData = localStorage.getItem("GalleryData");
    const parseData = JSON.parse(galleryData)
  if (parseData) {
      setGalleryEnabled(parseData.galleryEnabled);
    setGallery(parseData.gallery)
  }
  }, []);
  const getStoredFolder = useCallback(() => {
    const folder = localStorage.getItem("folder");
    if (folder !== null) {
      try {
        setFolder(JSON.parse(folder));
      } catch {
        console.log("Failed to setFolder");
      }
      return;
    }
    setFolder([]);
  }, []);
  const getStoredImages = useCallback(() => {
    const storedImages = localStorage.getItem("GalleryImages");
    if (storedImages) {
      setImages(JSON.parse(storedImages));
    }
  }, []);

  const handleImageSrc = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const newImage = {
          id: Date.now(),
          src: base64String,
          imageIconsEnabled : false,
          imageView : true 

        };

        setImages((prevImages) => [...prevImages, newImage]);
      };
      reader.readAsDataURL(file);
    }
  };
 const handleImageIcons = (id) => {
    setImages(
        images.map((data) => 
            data.id === id ? {
                ...data, 
                imageIconsEnabled: !data.imageIconsEnabled // Toggle instead of always true
            } : data
        )
    );
};
  const handleImgRef = () => {
    if (imgRef.current) {
      imgRef.current.click();
    }
  };
  const handleDeleteImage = (id) =>{
   const a = confirm("Do you really want to delete the Image")

   if (a) {
     const filteredArr = images.filter((img)=> 
      img.id !== id
    )
    setImages(filteredArr)
   }
   
  }



  return (
    <div className="mt-32 ">
      <div className="flex justify-between items-center ">
        <div className="flex flex-col gap-2.5">
          <input
            type="text"
          
            className={
              " input-heading  outline-none font-[spectural] text-[25px] border border-dashed bg-transparent py-[5px] px-2.5 text-" +
              textColor
            }
            value={gallery}
            onChange={(e) => setGallery(e.target.value)}
          />
          <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
        </div>
        <div>
          <Switch
            className=""
            checked={galleryEnabled}
            onChange={() => {
              setGalleryEnabled(!galleryEnabled);
              
            }}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
          <span className={`text-[16px] font-[Poppins] ${"text-"+textColor}`}>
            Enable
          </span>
        </div>
      </div>
      {galleryEnabled && (
        <div className="flex items-start flex-wrap flex-col gap-10 mt-12 ">
          <div className="flex flex-wrap gap-2">
            <div
              className={`flex items-center gap-2 px-[30px] py-2.5 border ${
                "border-" + textColor
              } ${" text-" + pageColor}`}
            >
              <Folder size={20} />
              <span>All</span>
            </div>
            <div className="flex gap-2 flex-wrap ">
              {folder.map((f) => {
                return (
                  <div
                    key={f.id}
                    className={"px-6 py-2 flex items-center gap-2 border "}
                  >
                    <input
                      type="text"
                      className={"input-heading  p-[3px] outline-none bg-transparent border border-dashed text-"+textColor}
                      value={f.name}
                      onChange={(e) => handleUpdatedFolder(e, f)}
                    />
                    <Trash
                      className={"cursor-pointer text-red-500"}
                      size={"18px"}
                      onClick={() => deleteGalleryTask(f.id)}
                    ></Trash>
                  </div>
                );
              })}
            </div>
            <div
              className={`flex items-center gap-2 px-[30px] py-2.5 cursor-pointer ${
                "bg-" + pageColor
              } ${" text-" + textColor}`}
              onClick={AddGalleryTask}
            >
              <Plus size={20} />
              <span>Add folder</span>
            </div>
          </div>

          <div className="image_folder  flex gap-3 flex-wrap ">
            {images.length === 0
              ? ""
              : images.map((image) => {
                  return (
                    <div className="relative " key={image.id}>
                      <img
                        className="w-[267px] h-[180px] object-cover "
                        src={image.src}
                        alt="Image"
                      />
                      <Ellipsis
                        className="absolute top-2 right-2 text-white cursor-pointer"
                        size={"32px"}
                        onClick={()=>handleImageIcons(image.id)}
                      />
                     {
                      image.imageIconsEnabled  &&  <div className={"absolute top-8 right-2 bg-white px-2.5 w-[100px] py-1 rounded-lg flex justify-between "}>
                        <Trash
                          className={" cursor-pointer text-" +pageColor}
                          size={"18px"}
                          onClick={()=>handleDeleteImage(image.id)}
                        />
                        <div>
                        <Eye
                          className={" cursor-pointer text-" +pageColor}
                          size="18px"
                        />
                       <img src={image.src} alt="" className="fixed w-96 h-96 flex justify-center items-center" />

                        </div>
                        <Folder
                          className={" cursor-pointer text-" +pageColor}
                          size="18px"
                        />
                      </div>
                     }
                    </div>
                  );
                })}
          </div>
          <div
            className={`${
              "bg-" + pageColor
            } flex items-center gap-2 py-2.5 px-[30px] ${
              "text-" + textColor
            } cursor-pointer`}
            onClick={() => {
              handleImgRef();
            }}
          >
            <Image />
            <span>Add Image</span>
          </div>
          <input
            type="file"
            name=""
            className="hidden"
            onChange={(e) => handleImageSrc(e)}
            ref={imgRef}
            id=""
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;

// onChange={(e) =>
//                   setFolder(
//                     folder.map((item) =>
//                       item.id === f.id
//                         ? { ...item, name: e.target.value }
//                         : item
//                     )
//                   )
//                 }

// const addFolder = () => {
//   const newFolder = { id: folder.length + 1, name: "New Folder" };
//   setFolder([...folder, newFolder]);
// };
