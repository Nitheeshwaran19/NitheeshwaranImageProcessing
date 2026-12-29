import fs from "fs";
import Jimp from "jimp";
import https from "node:https";
import { randomUUID } from "node:crypto";

// filterImageFromURL
// helper function to download, filter, and save the filtered image locally
// returns the absolute path to the local image
// INPUTS
//    inputURL: string - a publicly accessible url to an image file
// RETURNS
//    an absolute path to a filtered image locally saved file
 export async function filterImageFromURL(inputURL) {
  return new Promise(async (resolve, reject) => {
    try {
      const parsedUrl = new URL(inputURL);
      if (
        parsedUrl.protocol !== "https:" ||
        parsedUrl.hostname !== "upload.wikimedia.org"
        ) 
        {
          throw new Error("Image URL host is not allowed");
        }
        const imageBuffer = await new Promise((resolve, reject) => {
        https.get(inputURL, {
          headers: {
            "User-Agent": "UdacityImageProcessingMicroservice/1.0 (educational project)",
            "Accept": "image/jpeg,image/png,image/*"
          }
        }, (response) => {
          if (response.statusCode !== 200) {
            response.resume();
            reject(new Error(`Image download failed: HTTP ${response.statusCode}`));
            return;
          }
          const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10 MB
          const chunks = [];
          let totalSize = 0;
          response.on("data", (chunk) => {
            totalSize += chunk.length;
            if (totalSize > MAX_IMAGE_SIZE) {
              response.destroy(new Error("Image exceeds 10 MB limit"));
              return;
            }
            chunks.push(chunk);
          });
          response.on("end", () => {
            resolve(Buffer.concat(chunks));
          });
          response.on("error", reject);
        }).on("error", reject).setTimeout(15000, function () {
          this.destroy(new Error("Image download timed out"));
        });
      });
      
      const photo = await Jimp.read(imageBuffer);
      const outpath = `/tmp/filtered.${randomUUID()}.jpg`;
      await photo
        .resize(256, 256) // resize
        .quality(60) // set JPEG quality
        .greyscale() // set greyscale
        .write(outpath, (img) => {
          resolve(outpath);
        });
    } catch (error) {
      reject(error);
    }
  });
}

// deleteLocalFiles
// helper function to delete files on the local disk
// useful to cleanup after tasks
// INPUTS
//    files: Array<string> an array of absolute paths to files
 export async function deleteLocalFiles(files) {
  for (let file of files) {
    fs.unlinkSync(file);
  }
}
