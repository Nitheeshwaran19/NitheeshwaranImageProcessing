# Image Processing Microservice on AWS

**Author:** Nitheeshwaran Rajamani

## Project Overview

This project is an Image Processing Microservice developed as part of the Udacity Full Stack Apps on AWS course.

The application uses Node.js and Express to download an image from a URL, process it using Jimp, and return a filtered JPEG image.

The application is deployed on AWS Elastic Beanstalk.

## Technologies Used

- Node.js
- Express.js
- Jimp
- AWS Elastic Beanstalk
- Amazon EC2
- Amazon S3
- Git and GitHub

## Features

- Downloads images over HTTPS.
- Resizes images to 256 × 256 pixels.
- Converts images to grayscale.
- Compresses JPEG images using quality 60.
- Generates unique temporary filenames.
- Limits image downloads to 10 MB.
- Uses a 15-second socket inactivity timeout.
- Restricts image downloads to `upload.wikimedia.org`.
- Handles invalid image requests.

## Installation

Clone the repository:

```bash
git clone https://github.com/Nitheeshwaran19/NitheeshwaranImageProcessing.git
```

Navigate to the project:

```bash
cd NitheeshwaranImageProcessing
```

Install dependencies:

```bash
npm ci
```

Start the application:

```bash
npm start
```

By default, the application runs on:

```text
http://localhost:8082
```

## API Endpoint

### GET /filteredimage

Query parameter:

`image_url` - HTTPS URL of an image hosted on `upload.wikimedia.org`.

### Local Example

```text
http://localhost:8082/filteredimage?image_url=https://upload.wikimedia.org/wikipedia/commons/b/bd/Golden_tabby_and_white_kitten_n01.jpg
```

### Expected Response

- HTTP status: `200 OK`
- Content-Type: `image/jpeg`
- Image dimensions: 256 × 256
- Grayscale image

Invalid or unsupported image URLs return an error response.

## AWS Deployment

**AWS Region:** us-east-1

**Elastic Beanstalk Environment:**

`NitheeshwaranImageProcessing-env`

**Platform:**

Node.js 22 running on Amazon Linux 2023.

**Instance Type:**

`t3.micro`

**Deployment Configuration:**

Single-instance Elastic Beanstalk environment.

### Live Application

http://NitheeshwaranImageProcessing-env.eba-efm3mf8y.us-east-1.elasticbeanstalk.com

### Live Image Processing Example

```text
http://NitheeshwaranImageProcessing-env.eba-efm3mf8y.us-east-1.elasticbeanstalk.com/filteredimage?image_url=https://upload.wikimedia.org/wikipedia/commons/b/bd/Golden_tabby_and_white_kitten_n01.jpg
```

Note: The live URL is available only while the Elastic Beanstalk environment is running.

## Testing

The following tests were completed:

1. Local application startup.
2. Successful local image-processing request.
3. Invalid image URL rejection.
4. Successful Elastic Beanstalk deployment.
5. Successful live image-processing request returning HTTP 200.
6. Browser verification of the filtered image.

## Deployment Evidence

The following screenshots were captured:

- `01-live-filtered-image.png`
- `02-elastic-beanstalk-environment.png`

## GitHub Repository

https://github.com/Nitheeshwaran19/NitheeshwaranImageProcessing

## Author

Nitheeshwaran Rajamani

Udacity Full Stack Apps on AWS Project