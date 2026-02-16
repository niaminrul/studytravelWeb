
import Resizer from "react-image-file-resizer";


export const resizeFile =(file:File)=>{
    return new Promise<string>((resolve,reject)=> {
        try {
            Resizer.imageFileResizer(
                file,
                720,
                720,
                "JPEG",
                100,
                0,
                (data) => {
                    resolve(data as string);
                },
                "base64"
            );
        } catch (error) {
            reject(error);
        }
    })
}