import express from 'express';
import bodyParser from 'body-parser';
import {filterImageFromURL, deleteLocalFiles} from './util/util.js';



  // Init the Express application
  const app = express();

  // Set the network port
  const port = process.env.PORT || 8082;
  
  // Use the body parser middleware for post requests
  app.use(bodyParser.json());

  // @TODO1 IMPLEMENT A RESTFUL ENDPOINT
  // GET /filteredimage?image_url={{URL}}
  // endpoint to filter an image from a public url.
  // IT SHOULD
  //    1
  //    1. validate the image_url query
  //    2. call filterImageFromURL(image_url) to filter the image
  //    3. send the resulting file in the response
  //    4. deletes any files on the server on finish of the response
  // QUERY PARAMATERS
  //    image_url: URL of a publicly accessible image
  // RETURNS
  //   the filtered image file [!!TIP res.sendFile(filteredpath); might be useful]

    /**************************************************************************** */

    app.get('/filteredimage', async (req, res) => {
      const imageUrl = req.query.image_url;
    
      // Validate the image URL
      if (typeof imageUrl !== 'string' || !imageUrl.trim()) {
        return res.status(400).json({
          message: 'image_url query parameter is required'
        });
      }
    
      let parsedUrl;
    
      try {
        parsedUrl = new URL(imageUrl);
    
        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
          return res.status(422).json({
            message: 'Only HTTP and HTTPS image URLs are supported'
          });
        }
      } catch (error) {
        return res.status(422).json({
          message: 'Invalid image URL'
        });
      }
    
      let filteredPath;
    
      try {
        // Download, resize and filter the image
        filteredPath = await filterImageFromURL(parsedUrl.toString());
    
        // Send the filtered image
        res.status(200).sendFile(filteredPath, async (error) => {
          // Delete the temporary file after sending
          if (filteredPath) {
            try {
              await deleteLocalFiles([filteredPath]);
            } catch (cleanupError) {
              console.error('File cleanup failed:', cleanupError);
            }
          }
    
          if (error) {
            console.error('Image response failed:', error);
          }
        });
    
      } catch (error) {
        console.error('Image processing failed:', error);
    
        if (filteredPath) {
          try {
            await deleteLocalFiles([filteredPath]);
          } catch (cleanupError) {
            console.error('File cleanup failed:', cleanupError);
          }
        }
    
        if (!res.headersSent) {
          return res.status(422).json({
            message: 'Unable to process the image URL'
          });
        }
      }
    });

  //! END @TODO1
  
  // Root Endpoint
  // Displays a simple message to the user
  app.get( "/", async (req, res) => {
    res.send("try GET /filteredimage?image_url={{}}")
  } );
  

  // Start the Server
  app.listen( port, () => {
      console.log( `server running http://localhost:${ port }` );
      console.log( `press CTRL+C to stop server` );
  } );
