import React from "react";

export const All = (): JSX.Element => {
  // Social media links data
  const socialLinks = [
    {
      href: "https://www.instagram.com/uraiwyyy?igsh=dDlxZ3Zsd3IxY3ll&utm_source=qr",
      bgColor: "bg-[#c3ccd399]",
      borderRadius: "rounded-[21px]",
      shadow: "shadow-[0px_4px_11.6px_3px_#0099f966]",
      icon: "/img/camera-15047558-1.png",
      iconSize: "w-14 h-14",
      alt: "Camera",
    },
    {
      href: "https://www.facebook.com/share/1DpueiYZyX/?mibextid=wwXIfr",
      bgColor: "bg-[#d9d9d999]",
      borderRadius: "rounded-[25px]",
      shadow: "shadow-[0px_4px_15px_#0099f966]",
      icon: "/img/social-media-13266170-1.png",
      iconSize: "w-[60px] h-[60px]",
      alt: "Social media",
    },
    {
      href: "https://line.me/ti/p/MpIhZeK5t9",
      bgColor: "bg-[#d9d9d999]",
      borderRadius: "rounded-[25px]",
      shadow: "shadow-[0px_4px_15px_#0099f966]",
      icon: "/img/line-739246-1.png",
      iconSize: "w-14 h-14",
      alt: "Line",
    },
    {
      href: "https://www.tiktok.com/@badbunnz_ver0.5?_t=ZS-8zSGg9Tuw6y&_r=1",
      bgColor: "bg-[#d9d9d999]",
      borderRadius: "rounded-[25px]",
      shadow: "shadow-[0px_4px_15px_#0099f966]",
      icon: "/img/tik-tok-3046125-1.png",
      iconSize: "w-[50px] h-[50px]",
      alt: "Tik tok",
    },
  ];

  // Navigation tabs data
  const navigationTabs = [
    { label: "Illustration", active: true },
    { label: "3D", active: false },
    { label: "VDO", active: false },
    { label: "Other", active: false },
  ];

  // Section headers data
  const sectionHeaders = [
    {
      title: "3D",
      position: "top-[17569px] left-0",
      linePosition: "top-[300px] left-0",
      lineWidth: "w-[669px]",
      lineSrc: "/img/line-9.svg",
    },
    {
      title: "VDO",
      position: "top-[20795px] left-[147px]",
      linePosition: "top-[300px] left-[757px]",
      lineWidth: "w-[575px]",
      lineSrc: "/img/line-10.svg",
    },
    {
      title: "Other",
      position: "top-[23040px] left-[-93px]",
      linePosition: "top-[300px] left-0",
      lineWidth: "w-[575px]",
      lineSrc: "/img/line-11.svg",
    },
  ];

  // Gallery images data
  const galleryImages = [
    {
      src: "/img/mask-group-1.png",
      className: "absolute w-[438px] h-[654px] top-[756px] left-[863px]",
      alt: "Mask group",
    },
    {
      src: "/img/img-0114-1.png",
      className:
        "absolute w-[488px] h-[650px] top-[1559px] left-[135px] aspect-[0.75] object-cover",
      alt: "Img",
    },
    {
      src: "/img/img-0810-1.png",
      className:
        "absolute w-80 h-[461px] top-[950px] left-[135px] aspect-[0.69] object-cover",
      alt: "Img",
    },
    {
      src: "/img/screenshot-2025-09-05-042612-1.png",
      className:
        "absolute w-[338px] h-[460px] top-[951px] left-[490px] aspect-[0.74] object-cover",
      alt: "Screenshot",
    },
    {
      src: "/img/mask-group-2.png",
      className: "absolute w-[482px] h-[352px] top-[2253px] left-[141px]",
      alt: "Mask group",
    },
    {
      src: "/img/img-0393.png",
      className:
        "absolute w-[642px] h-[927px] top-[2119px] left-[659px] aspect-[0.69] object-cover",
      alt: "Img",
    },
    {
      src: "/img/mask-group-3.png",
      className: "absolute w-[289px] h-[383px] top-[1709px] left-[671px]",
      alt: "Mask group",
    },
    {
      src: "/img/mask-group-4.png",
      className: "absolute w-[291px] h-96 top-[1708px] left-[1010px]",
      alt: "Mask group",
    },
  ];

  return (
    <div
      className="bg-white grid justify-items-center [align-items:start] w-screen"
      data-model-id="1:2"
    >
      <div className="bg-white overflow-hidden w-[1440px] h-[27095px] relative">
        {/* Section Headers */}
        {sectionHeaders.map((section, index) => (
          <div
            key={index}
            className={`absolute w-[1001px] h-[385px] ${section.position}`}
          >
            <div className="absolute w-[1001px] h-[305px] top-20 left-0 bg-black" />
            <div className="w-[739px] h-[338px] top-0 left-[147px] text-[150px] text-right absolute [font-family:'Inter',Helvetica] font-normal text-white tracking-[0] leading-[normal]">
              {section.title}
            </div>
            <img
              className={`${section.lineWidth} ${section.linePosition} absolute h-px`}
              alt="Line"
              src={section.lineSrc}
            />
          </div>
        ))}

        <div className="absolute w-[1332px] h-[385px] top-[20795px] left-[147px]">
          <div className="absolute w-[1001px] h-[305px] top-20 left-[293px] bg-black" />

          <div className="w-[739px] h-[338px] top-0 left-0 text-white text-[150px] text-right absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
            VDO
          </div>

          <img
            className="w-[575px] top-[300px] left-[757px] absolute h-px"
            alt="Line"
            src="/img/line-10.svg"
          />
        </div>

        <div className="absolute w-[1095px] h-[385px] top-[23040px] left-[-93px]">
          <div className="absolute w-[1001px] h-[305px] top-20 left-[94px] bg-black" />

          <div className="w-[739px] h-[338px] top-0 left-[243px] text-white text-[150px] text-right absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
            Other
          </div>

          <img
            className="w-[575px] top-[300px] left-0 absolute h-px"
            alt="Line"
            src="/img/line-11.svg"
          />
        </div>

        {/* Header Section */}
        <div className="absolute w-[1445px] h-[873px] top-[-118px] left-0">
          <div className="absolute w-[1439px] h-[873px] top-0 left-0">
            <div className="absolute w-[1439px] h-[536px] top-0 left-0 aspect-[2.69] bg-[url(/img/copy-1-1.png)] bg-[100%_100%]" />

            <img
              className="absolute w-[244px] h-[244px] top-[211px] left-[223px]"
              alt="Mask group"
              src="/img/mask-group.png"
            />

            {/* Social Media Links */}
            {socialLinks.map((link, index) => (
              <a
                key={index}
                className={`w-[100px] h-[100px] top-[304px] left-[${553 + index * 170}px] ${link.bgColor} ${link.borderRadius} ${link.shadow} absolute`}
                href={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  className={`absolute ${link.iconSize} top-[22px] left-[22px] aspect-[1] object-cover`}
                  alt={link.alt}
                  src={link.icon}
                />
              </a>
            ))}

            <a
              className="w-[100px] h-[100px] top-[304px] left-[893px] bg-[#d9d9d999] rounded-[25px] shadow-[0px_4px_15px_#0099f966] absolute"
              href="https://line.me/ti/p/MpIhZeK5t9"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-14 h-14 top-[22px] left-[22px] aspect-[1] object-cover"
                alt="Line"
                src="/img/line-739246-1.png"
              />
            </a>

            <a
              className="absolute w-[100px] h-[100px] top-[304px] left-[553px] bg-[#c3ccd399] rounded-[21px] shadow-[0px_4px_11.6px_3px_#0099f966]"
              href="https://www.instagram.com/uraiwyyy?igsh=dDlxZ3Zsd3IxY3ll&amp;utm_source=qr"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-14 h-14 top-[22px] left-[22px] aspect-[1] object-cover"
                alt="Camera"
                src="/img/camera-15047558-1.png"
              />
            </a>

            <a
              className="absolute w-[100px] h-[100px] top-[304px] left-[723px] bg-[#d9d9d999] rounded-[25px] shadow-[0px_4px_15px_#0099f966]"
              href="https://www.facebook.com/share/1DpueiYZyX/?mibextid=wwXIfr"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-[60px] h-[60px] top-5 left-5 aspect-[1] object-cover"
                alt="Social media"
                src="/img/social-media-13266170-1.png"
              />
            </a>

            <a
              className="absolute w-[100px] h-[100px] top-[304px] left-[1063px] bg-[#d9d9d999] rounded-[25px] shadow-[0px_4px_15px_#0099f966]"
              href="https://www.tiktok.com/@badbunnz_ver0.5?_t=ZS-8zSGg9Tuw6y&amp;_r=1"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-[50px] h-[50px] top-[25px] left-[25px] aspect-[1] object-cover"
                alt="Tik tok"
                src="/img/tik-tok-3046125-1.png"
              />
            </a>

            <p className="absolute top-[416px] left-[553px] [font-family:'Inter',Helvetica] font-normal text-white text-3xl tracking-[0] leading-[normal]">
              <span className="[font-family:'Inter',Helvetica] font-normal text-white text-3xl tracking-[0]">
                Medical Illustration student at Khon Kaen university
                <br />
              </span>

              <span className="text-xl">Tel. 080-331-3335</span>
            </p>

            <div className="absolute top-[210px] left-[553px] [font-family:'Inter',Helvetica] font-bold text-white text-[70px] tracking-[0] leading-[normal]">
              Uraiwan Kongtako
            </div>

            <div className="w-[739px] h-[338px] text-black text-[150px] figma-text-fix text-align-bottom [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
              Illustration
            </div>

            {/* Navigation Tabs */}
            <div className="w-[289px] h-[122px] top-[536px] left-0 absolute">
              <div className="h-[122px]">
                <div className="relative w-[289px] h-[121px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-[29px] left-[72px] text-black text-3xl absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    Illustration
                  </div>
                </div>
              </div>
            </div>

            <img
              className="absolute w-[289px] h-[122px] top-[536px] left-[289px]"
              alt="Group"
              src="/img/group-10.svg"
            />

            <div className="absolute w-[289px] h-[122px] top-[536px] left-[578px]">
              <div className="h-[122px]">
                <div className="w-[289px] h-[122px]">
                  <div className="relative h-[121px]">
                    <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                    <div className="absolute w-[214px] top-[29px] left-[34px] [font-family:'Inter',Helvetica] font-normal text-black text-3xl text-center tracking-[0] leading-[normal]">
                      {" "}
                      3D
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[289px] h-[125px] top-[536px] absolute left-[867px]">
            <div className="h-[125px]">
              <div className="relative w-[289px] h-[124px]">
                <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                <div className="w-[214px] top-8 left-[37px] text-black text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                  VDO
                </div>
              </div>
            </div>
          </div>

          <div className="absolute w-[289px] h-[122px] top-[536px] left-[1156px]">
            <div className="h-[122px]">
              <div className="relative w-[289px] h-[121px]">
                <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                <div className="w-[214px] top-[29px] left-[38px] text-black text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                  Other
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Drawing Section */}
        <div className="absolute w-[824px] h-[106px] top-[756px] left-0 bg-black">
          <div className="absolute top-[9px] left-[532px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Drawing
          </div>

          <img
            className="absolute w-[506px] h-px top-[78px] left-0.5"
            alt="Line"
            src="/img/line-1.svg"
          />
        </div>

        {/* Painting Section */}
        <div className="absolute w-[769px] h-[106px] top-[1559px] left-[671px] bg-black">
          <div className="absolute top-[9px] left-[30px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Painting
          </div>

          <img
            className="w-[472px] top-[78px] left-[297px] absolute h-px"
            alt="Line"
            src="/img/line-2.svg"
          />
        </div>

        {/* Gallery Images */}
        {galleryImages.map((image, index) => (
          <img
            key={index}
            className={image.className}
            alt={image.alt}
            src={image.src}
          />
        ))}

        <img
          className="absolute w-[641px] h-[323px] top-[3080px] left-[659px] aspect-[0.5] object-cover"
          alt="Img"
          src="/img/img-9190-1.png"
        />

        <img
          className="absolute w-[483px] h-[513px] top-[2649px] left-[135px] aspect-[0.94] object-cover"
          alt="Img"
          src="/img/img-9185-1.png"
        />

        <img
          className="absolute w-[303px] h-[477px] top-[3437px] left-[1013px]"
          alt="Mask group"
          src="/img/mask-group-5.png"
        />

        <img
          className="absolute w-[483px] h-[716px] top-[3198px] left-[135px]"
          alt="Mask group"
          src="/img/mask-group-6.png"
        />

        <img
          className="absolute w-[378px] h-[482px] top-[3950px] left-[135px] aspect-[0.78] object-cover"
          alt="Img"
          src="/img/img-9184-1.png"
        />

        <img
          className="absolute w-[345px] h-[482px] top-[3950px] left-[567px] aspect-[0.72] object-cover"
          alt="Img"
          src="/img/img-9186-1.png"
        />

        <img
          className="absolute w-[350px] h-[475px] top-[3957px] left-[966px]"
          alt="Mask group"
          src="/img/mask-group-7.png"
        />

        <img
          className="absolute w-[307px] h-[475px] top-[3442px] left-[659px]"
          alt="Mask group"
          src="/img/mask-group-8.png"
        />

        {/* Illustration Vector Section */}
        <div className="absolute w-[1317px] h-[776px] top-[4491px] left-0">
          <div className="absolute w-[824px] h-[106px] top-0 left-0 bg-black">
            <div className="top-[9px] left-[181px] text-white text-[70px] absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
              Illustration (vector)
            </div>
          </div>

          <div className="absolute w-[1204px] h-[776px] top-0 left-[113px]">
            <img
              className="absolute w-[451px] h-[640px] top-0 left-[753px] aspect-[0.7] object-cover"
              alt="Element"
              src="/img/653070121-7-job7-1.png"
            />

            <img
              className="absolute w-[1028px] h-[533px] top-[243px] left-0"
              alt="Mask group"
              src="/img/mask-group-10.png"
            />
          </div>
        </div>

        {/* Digital Paint Section */}
        <div className="absolute w-[1510px] h-[1878px] top-[5721px] left-0">
          <div className="absolute w-[1510px] h-[1878px] top-0 left-0">
            <div className="absolute w-[1439px] h-[106px] top-0 left-0 bg-black" />

            <div className="absolute top-[9px] left-[533px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
              Digitalpaint
            </div>

            <img
              className="w-[511px] top-[78px] left-0.5 absolute h-px"
              alt="Line"
              src="/img/line-4.svg"
            />

            <img
              className="w-[511px] top-[78px] left-[929px] absolute h-px"
              alt="Line"
              src="/img/line-5.svg"
            />

            <img
              className="absolute w-[475px] h-[524px] top-[1017px] left-[113px] aspect-[0.91]"
              alt="Element"
              src="/img/653070121-7-1.png"
            />

            <img
              className="absolute w-[486px] h-[633px] top-[925px] left-[608px] aspect-[0.77]"
              alt="Anatomy"
              src="/img/anatomy-work1-2-1.png"
            />

            <img
              className="absolute w-[454px] h-[1423px] top-[78px] left-[1056px] aspect-[0.32] object-cover"
              alt="Copy"
              src="/img/image.png"
            />

            <img
              className="absolute w-[548px] h-[686px] top-[140px] left-[546px] aspect-[0.8] object-cover"
              alt="Element"
              src="/img/1.png"
            />

            <div className="absolute w-[739px] h-[338px] top-[1540px] left-[76px] [font-family:'Inter',Helvetica] font-normal text-black text-[150px] text-right tracking-[0] leading-[normal]">
              Graphic
            </div>
          </div>

          <img
            className="absolute w-[410px] h-[785px] top-[191px] left-[135px] aspect-[0.52]"
            alt="Copy"
            src="/img/copy-1.png"
          />
        </div>

        <img
          className="absolute w-[322px] h-[419px] top-[5267px] left-[513px]"
          alt="Mask group"
          src="/img/mask-group-9.png"
        />

        <img
          className="absolute w-[450px] h-[454px] top-[5267px] left-[866px]"
          alt="Mask group"
          src="/img/mask-group-11.png"
        />

        <img
          className="absolute w-[322px] h-[419px] top-[5267px] left-[135px]"
          alt="Mask group"
          src="/img/mask-group-12.png"
        />

        {/* Poster Section */}
        <div className="absolute w-[824px] h-[106px] top-[7619px] left-[-9px] bg-black">
         <div className="w-[215px] h-[85px] text-white text-[70px] figma-text-fix text-align-bottom ml-[500px] [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
            Poster
        </div>

          <img
            className="w-[507px] left-0.5 absolute h-px top-[78px]"
            alt="Line"
            src="/img/line-4-2.svg"
          />
        </div>

        <img
          className="absolute w-[684px] h-[385px] top-[7757px] left-[131px] aspect-[1.78] object-cover"
          alt="Copyx"
          src="/img/copy1920x1080-1.png"
        />

        <img
          className="absolute w-[441px] h-[624px] top-[7619px] left-[855px] aspect-[0.71] object-cover"
          alt="Graphic final"
          src="/img/graphic-final-653070121-7-1.png"
        />

        <img
          className="absolute w-[684px] h-[226px] top-[8192px] left-[131px] aspect-[3.02] object-cover"
          alt="Element"
          src="/img/2-1.png"
        />

        <img
          className="absolute w-[440px] h-[440px] top-[8275px] left-[855px] aspect-[1] object-cover"
          alt="Element"
          src="/img/0-1.png"
        />

        <img
          className="absolute w-[684px] h-[257px] top-[8468px] left-[131px] aspect-[2.67] object-cover"
          alt="Element"
          src="/img/2final1-1.png"
        />

        <img
          className="absolute w-[441px] h-[624px] top-[8747px] left-[855px] aspect-[0.71] object-cover"
          alt="Element"
          src="/img/01-1.png"
        />

        <img
          className="absolute w-[684px] h-[257px] top-[8775px] left-[131px] aspect-[2.66] object-cover"
          alt="Page"
          src="/img/final1-page-1-1.png"
        />

        <img
          className="absolute w-[684px] h-[293px] top-[9082px] left-[131px] aspect-[2.33] object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-073452-1.png"
        />

        {/* Product Design Section */}
        <div className="absolute w-[1371px] h-[700px] top-[9436px] left-[-9px]">
          <img
            className="absolute w-[636px] h-[594px] top-[78px] left-[735px] aspect-[1.07]"
            alt="Mock up"
            src="/img/mock-up-2-1.png"
          />

          <div className="absolute w-[824px] h-[106px] top-0 left-0 bg-black" />

          <div className="absolute top-[9px] left-[304px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Product design
          </div>

          <img
            className="w-[280px] top-[78px] left-0.5 absolute h-px"
            alt="Line"
            src="/img/line-5-2.svg"
          />

          <img
            className="absolute w-[504px] h-[579px] top-[121px] left-[277px] aspect-[0.87]"
            alt="Project"
            src="/img/project-1.png"
          />

          <img
            className="absolute w-[319px] h-[554px] top-[133px] left-24 aspect-[0.58]"
            alt="Moc"
            src="/img/moc-1.png"
          />
        </div>

        {/* Brochure Section */}
        <div className="absolute w-[1447px] h-[1336px] top-[10228px] -left-px bg-[url(/img/mockup-1.png)] bg-[100%_100%]">
          <div className="absolute w-[538px] h-[106px] top-[60px] left-[909px] bg-white" />

          <div className="absolute top-[69px] left-[936px] [font-family:'Inter',Helvetica] font-normal text-[#050505] text-[70px] tracking-[0] leading-[normal]">
            Brochure
          </div>

          <img
            className="w-[185px] top-[138px] left-[1262px] absolute h-px"
            alt="Line"
            src="/img/line-6.svg"
          />
        </div>

        {/* Logo Design Section */}
        <div className="absolute w-[781px] h-[106px] top-[11638px] left-[-9px] bg-black">
          <div className="absolute top-[9px] left-[304px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Logo design
          </div>

          <img
            className="w-[280px] top-[78px] left-0.5 absolute h-px"
            alt="Line"
            src="/img/line-7.svg"
          />
        </div>

        <img
          className="absolute w-[246px] h-[246px] top-[11648px] left-[812px] aspect-[1] object-cover"
          alt="Element copy"
          src="/img/6-2-copy-1.png"
        />

        <img
          className="absolute w-[246px] h-[246px] top-[11648px] left-[1097px] aspect-[1] object-cover"
          alt="Logo final"
          src="/img/logo-final-1.png"
        />
        <div className="absolute w-[1440px] h-[890px] top-[11916px] left-1.5 bg-[#ffc4c4]">
          <img
            className="absolute w-[1259px] h-[890px] top-0 left-[102px] aspect-[1.41] object-cover"
            alt="Element"
            src="/img/653070121-7-job10-1.png"
          />
        </div>

        {/* Text Book Section */}
        <div className="absolute w-[849px] h-[106px] top-[12856px] left-[632px]">
          <div className="absolute w-[814px] h-[106px] top-0 left-0 bg-black" />

          <div className="absolute top-[9px] left-9 [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Text book
          </div>

          <img
            className="w-[442px] top-[78px] left-[407px] absolute h-px"
            alt="Line"
            src="/img/line-8.svg"
          />
        </div>

        <p className="absolute top-[12990px] left-[676px] [font-family:'Inter',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[normal] whitespace-nowrap">
          Written and drawing by myself
        </p>

        <div className="absolute w-[1438px] h-[955px] top-[13068px] left-2 bg-[url(/img/blue-white-brown-minimalist-simple-clean-life-story-book-mockup-3.png)] bg-[100%_100%]">
          <a
            href="https://anyflip.com/zhrsf/atjz/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <p className="top-5 left-[827px] text-[#239ced] absolute [font-family:'Inter',Helvetica] font-normal text-3xl tracking-[0] leading-[normal] underline whitespace-nowrap">
              click here to read full version
            </p>
          </a>
        </div>

        {/* Cook Book Section */}
        <div className="absolute w-[1284px] h-[1395px] top-[14050px] left-1.5">
          <div className="absolute w-[824px] h-[106px] top-0 left-0 bg-black">
            <div className="absolute top-[9px] left-[451px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
              Cook book
            </div>

            <img
              className="w-[442px] top-[78px] left-0.5 absolute h-px"
              alt="Line"
              src="/img/image.svg"
            />
          </div>

          <div className="absolute w-[1274px] h-[1395px] top-0 left-2.5">
            <div className="absolute w-[1003px] h-[1265px] top-[130px] left-0">
              <p className="absolute top-0 left-[123px] [font-family:'Inter',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[normal] whitespace-nowrap">
                Written and photographed by myself
              </p>

              <img
                className="absolute w-[816px] h-[1225px] top-10 left-0 aspect-[0.67]"
                alt="Blue white brown"
                src="/img/blue-white-brown-minimalist-simple-clean-life-story-book-mockup.png"
              />

              <a
                href="https://anyflip.com/zhrsf/mejl/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <p className="absolute top-[1130px] left-[595px] [font-family:'Inter',Helvetica] font-normal text-[#6fafd9] text-3xl tracking-[0] leading-[normal] underline whitespace-nowrap">
                  click here to read full version
                </p>
              </a>
            </div>

            <img
              className="w-[411px] h-[541px] top-0 aspect-[0.76] absolute left-[849px]"
              alt="Element final"
              src="/img/653070121-7-final-project-page-14-1.png"
            />

            <img
              className="w-[425px] h-[574px] top-[578px] aspect-[0.74] absolute left-[849px]"
              alt="Element final"
              src="/img/653070121-7-final-project-page-14-2.png"
            />
          </div>
        </div>

        {/* Cartoon Book Section */}
        <div className="absolute w-[931px] h-[106px] top-[15445px] left-[-42px] bg-black">
          <div className="absolute top-[9px] left-[451px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Cartoon book
          </div>

          <img
            className="w-[442px] top-[78px] left-0.5 absolute h-px"
            alt="Line"
            src="/img/line-2-2.svg"
          />
        </div>

        <a
          href="https://anyflip.com/zhrsf/wqww/"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            className="w-[668px] h-[675px] top-[15576px] left-[137px] aspect-[0.99] absolute block"
            alt="Blue white brown"
            src="/img/blue-white-brown-minimalist-simple-clean-life-story-book-mockup-1.png"
          />
        </a>

        <img
          className="absolute w-[461px] h-[452px] top-[15576px] left-[863px] aspect-[1.02]"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-055012-1.png"
        />

        <img
          className="w-[221px] h-[219px] top-[16045px] left-[864px] aspect-[1.01] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-055534.png"
        />

        <img
          className="w-[221px] h-[221px] top-[16043px] left-[1098px] aspect-[1] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-055612.png"
        />

        <a
          href="https://anyflip.com/zhrsf/wqww/"
          rel="noopener noreferrer"
          target="_blank"
        >
          <p className="top-[16275px] left-[280px] text-[#6fafd9] absolute [font-family:'Inter',Helvetica] font-normal text-3xl tracking-[0] leading-[normal] underline whitespace-nowrap">
            click here to read full version
          </p>
        </a>

        {/* Student Guidebook Section */}
        <div className="absolute w-[1155px] h-[106px] top-[16365px] left-[326px]">
          <div className="absolute w-[1120px] h-[106px] top-0 left-0 bg-black" />

          <a
            className="absolute top-[9px] left-[57px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]"
            href="https://www.google.com/search?sca_esv=4c8145c9451343a3&amp;cs=1&amp;q=Student+Guidebook&amp;sa=X&amp;ved=2ahUKEwjRhv22msCPAxX4oWMGHRB3LVQQxccNegQIEBAB&amp;mstk=AUtExfCWDtx-kgv0u_WKdGMv4roeGEkIjz7fTIAkEiDqjkY1ekA3ILXUPqJfPliYv0wZLODP7HnwaucPGvQGSbVo_dWmygEE280x9y4ZN9BxBX20Zs3j4AsDuUSh9MaEefpT1nrCuPhqpV8WtCv888DRJGses_mMYqKu-ABS27nnHZHQkqHxhTX_VtRKaOm6Q7z8bgz2&amp;csui=3"
            rel="noopener noreferrer"
            target="_blank"
          >
            Student Guidebook
          </a>

          <img
            className="w-[442px] top-[78px] left-[713px] absolute h-px"
            alt="Line"
            src="/img/line-3-2.svg"
          />
        </div>

        <div className="absolute w-[1080px] h-[894px] top-[16496px] left-[265px]">
          <a
            href="https://anyflip.com/zhrsf/fiah/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <p className="top-[858px] left-[234px] text-[#6fafd9] absolute [font-family:'Inter',Helvetica] font-normal text-3xl tracking-[0] leading-[normal] underline whitespace-nowrap">
              click here to read full version
            </p>
          </a>

          <a
            href="https://anyflip.com/zhrsf/fiah/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <img
              className="w-[1080px] h-[859px] top-0 left-0 aspect-[1.26] absolute block"
              alt="Blue white brown"
              src="/img/blue-white-brown-minimalist-simple-clean-life-story-book-mockup-2.png"
            />
          </a>
        </div>

        {/* 3D Work Section */}
        <img
          className="absolute w-[1162px] h-[654px] top-[17973px] left-[143px] aspect-[1.78] object-cover"
          alt="Element"
          src="/img/653070121-7-job1-3-1.png"
        />

        <img
          className="absolute w-[1181px] h-[835px] top-[18701px] left-[143px] aspect-[1.41] object-cover"
          alt="Element"
          src="/img/653070121-7-job3-1.png"
        />

        <img
          className="absolute w-[1173px] h-[720px] top-[19555px] left-[143px] aspect-[1.63] object-cover"
          alt="Element"
          src="/img/653070121-7-job2-1.png"
        />

        <div className="absolute w-[1173px] h-[452px] top-[20294px] left-[143px]">
          <div className="relative h-[452px]">
            <img
              className="w-[798px] h-[452px] left-[375px] aspect-[1.77] absolute top-0"
              alt="Element"
              src="/img/653070121-7-job4-1.png"
            />

            <img
              className="w-[391px] h-[450px] left-0 aspect-[0.87] absolute top-0"
              alt="Element"
              src="/img/653070121-7-job4-2.png"
            />
          </div>
        </div>

        {/* Video Section */}
        <div className="absolute w-[1197px] h-[660px] top-[21908px] left-[145px]">
          <div className="absolute w-[1197px] h-[660px] top-0 left-0">
            <img
              className="absolute w-[530px] h-[660px] top-0 left-0 aspect-[0.8] object-cover"
              alt="Element"
              src="/img/470708294-545676791624773-1009932690212217315-n-1.png"
            />

            <a
              href="https://drive.google.com/file/d/1TXHcBmPnInrgAekoWRnh9A6pv-G9wUFi/view?usp=drive_link"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-[291px] h-[289px] top-[371px] left-[906px] aspect-[1.01] block"
                alt="Screenshot"
                src="/img/screenshot-2025-09-05-085524-1.png"
              />
            </a>

            <img
              className="absolute w-[269px] h-[289px] top-[371px] left-[588px] aspect-[0.93] object-cover"
              alt="Screenshot"
              src="/img/screenshot-2025-09-05-090842-1.png"
            />

            <p className="absolute w-[530px] top-[623px] left-[458px] [font-family:'Inter',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[normal]">
              <span className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0]">
                3D motion{" "}
              </span>

              <a
                href="https://drive.google.com/file/d/1IfGocNGOlRUNbSkFNRiXHrZJ94c3qI7Y/view?usp=drive_link"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="underline">watch full VDO</span>
              </a>
            </p>
          </div>

          <div className="absolute w-[609px] h-[344px] top-0 left-[588px]">
            <a
              href="https://drive.google.com/file/d/1u9WNbDPUjH3F1eFK5JjpiKo2RB9kB0WU/view?usp=sharing"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                className="absolute w-[609px] h-[344px] top-0 left-0 aspect-[1.77] object-cover block"
                alt="Screenshot"
                src="/img/screenshot-2025-09-05-084238-1.png"
              />
            </a>

            <p className="absolute w-[530px] top-[305px] left-10 [font-family:'Inter',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[normal]">
              <span className="font-bold">Editor</span>

              <span className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0]">
                {" "}
                :{" "}
              </span>

              <a
                href="https://drive.google.com/file/d/1u9WNbDPUjH3F1eFK5JjpiKo2RB9kB0WU/view?usp=sharing"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="underline">watch full movie</span>
              </a>
            </p>
          </div>
        </div>

        {/* MV Project Section */}
        <div className="absolute w-[530px] h-[415px] top-[21212px] left-[911px]">
          <p className="absolute w-[412px] top-[60px] left-0 [font-family:'Inter',Helvetica] font-normal text-transparent text-[25px] text-justify tracking-[0] leading-[normal]">
            <span className="font-bold text-black">
              Concept
              <br />
            </span>

            <span className="text-black text-base">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The life of a
              young fashion design student who is trapped in the same daily
              &quot;loop.&quot; She wakes up, takes a shower, gets dressed, and
              goes to class—day after day. While her real life is caught in
              repetition, her dreams are filled with freedom and the hope that
              one day she will live like the princess she has always imagined
              herself to be. Much like Rapunzel, who spends her life repeating
              the same routine in a tower.
              <br />
            </span>

            <span className="text-black text-xl">
              <br />
            </span>

            <span className="font-bold text-black">
              Responsibilities
              <br />
            </span>

            <span className="text-black text-xl">
              Editor&amp;colorist , write storyboard , acting coach , data
              wrangler , choreography , stylist , Makeup &amp; Hair-do
              <br />
              <br />
            </span>

            <a
              href="https://youtu.be/dWyOnrKsR4Y"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="text-[#0099f9] text-xl underline">
                watch full mv
              </span>
            </a>
          </p>

          <div className="absolute w-[530px] top-0 left-0 [font-family:'Inter',Helvetica] font-bold text-black text-[40px] tracking-[0] leading-[normal]">
            MV project group
          </div>
        </div>

        <img
          className="absolute w-[716px] h-[402px] top-[21222px] left-[145px] aspect-[1.78] object-cover"
          alt="Cover mv"
          src="/img/cover-mv-2.png"
        />

        <img
          className="w-[283px] h-[158px] top-[21659px] left-[1056px] aspect-[1.79] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-083707.png"
        />

        <img
          className="w-[287px] h-[159px] top-[21657px] left-[445px] aspect-[1.8] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-083731.png"
        />

        <img
          className="w-[284px] h-[159px] top-[21657px] left-[751px] aspect-[1.78] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-083540.png"
        />

        <img
          className="w-[551px] h-[312px] top-[22656px] left-[143px] aspect-[1.76] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-091956.png"
        />

        <img
          className="w-[551px] h-[309px] top-[22656px] left-[768px] aspect-[1.78] absolute object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-091851.png"
        />

        <p className="absolute w-[530px] top-[22975px] left-[163px] [font-family:'Inter',Helvetica] font-normal text-[#0099f9] text-xl text-center tracking-[0] leading-[normal]">
          <span className="[font-family:'Inter',Helvetica] font-normal text-[#0099f9] text-xl tracking-[0]">
            motion grafic{" "}
          </span>

          <a
            href="https://drive.google.com/file/d/1QoC0JDcFkbs-6g4MCWG5fEPowWz5W6JK/view?usp=sharing"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="underline">watch full VDO</span>
          </a>
        </p>

        <p className="absolute w-[530px] top-[22975px] left-[786px] [font-family:'Inter',Helvetica] font-normal text-[#0099f9] text-xl text-center tracking-[0] leading-[normal]">
          <span className="[font-family:'Inter',Helvetica] font-normal text-[#0099f9] text-xl tracking-[0]">
            motion grafic{" "}
          </span>

          <a
            href="https://drive.google.com/file/d/1U-_FJHCG7l4dH7K5Fw6FYE8HYg0egyUH/view?usp=sharing"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="underline">watch full VDO</span>
          </a>
        </p>

        {/* Sculpture Section */}
        <div className="absolute w-[1453px] h-[705px] top-[23466px] -left-0.5 bg-[url(/img/img-7272-2.png)] bg-[100%_100%]">
          <div className="absolute w-[412px] top-[654px] left-[101px] [font-family:'Inter',Helvetica] font-bold text-white text-3xl text-justify tracking-[0] leading-[normal]">
            Creative keycap
          </div>

          <div className="absolute w-[824px] h-[106px] top-[599px] left-[625px] bg-black">
            <div className="absolute top-[9px] left-[55px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
              sculpture
            </div>

            <img
              className="w-[444px] left-[373px] absolute h-px top-[78px]"
              alt="Line"
              src="/img/line-4-3.svg"
            />
          </div>
        </div>

        <img
          className="absolute w-[363px] h-[506px] top-[24220px] left-44 aspect-[0.72] object-cover"
          alt="Img"
          src="/img/img-9183-1.png"
        />

        <img
          className="absolute w-[371px] h-[506px] top-[24220px] left-[558px] aspect-[0.73]"
          alt="Img"
          src="/img/img-4493-1.png"
        />

        <div className="absolute w-96 top-[24219px] left-[958px] [font-family:'Inter',Helvetica] font-bold text-black text-3xl text-justify tracking-[0] leading-[normal]">
          Pediatric Suction Training Manikin
        </div>

        <p className="absolute w-96 top-[24291px] left-[958px] [font-family:'Inter',Helvetica] font-normal text-black text-xl text-justify tracking-[0] leading-[normal]">
          {" "}
          This pediatric suction training manikin is essential for developing
          safe and effective airway management skills. It allows students and
          healthcare professionals to practice suction techniques in infants
          without risking real patients, ensuring confidence, accuracy, and
          patient safety.
        </p>

        {/* Coding Section */}
        <div className="absolute w-[746px] h-[106px] top-[24786px] -left-0.5 bg-black">
          <div className="absolute top-[9px] left-[469px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Coding
          </div>

          <img
            className="absolute w-[444px] h-px top-[78px] left-0.5"
            alt="Line"
            src="/img/line-5-3.svg"
          />
        </div>

        <img
          className="absolute w-[1009px] h-[569px] top-[24941px] left-[238px] aspect-[1.77] object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-093849-1.png"
        />

        {/* Photographer Section */}
        <div className="absolute w-[1199px] h-[1003px] top-[25521px] left-[239px]">
          <img
            className="absolute w-[1008px] h-[975px] top-0 left-0 aspect-[1.03] object-cover"
            alt="Screenshot"
            src="/img/screenshot-2025-09-05-093944-1.png"
          />

          <div className="absolute w-[996px] h-[106px] top-[897px] left-[203px] bg-black" />

          <div className="absolute top-[906px] left-[275px] [font-family:'Inter',Helvetica] font-normal text-white text-[70px] tracking-[0] leading-[normal]">
            Photographer
          </div>

          <img
            className="absolute w-[444px] h-px top-[975px] left-[755px]"
            alt="Line"
            src="/img/line-6-2.svg"
          />
        </div>

        <img
          className="absolute w-[662px] h-[336px] top-[26558px] left-[136px] aspect-[1.97]"
          alt="Img"
          src="/img/img-0086-1.png"
        />

        <img
          className="absolute w-[496px] h-[331px] top-[26558px] left-[813px] aspect-[1.5] object-cover"
          alt="Img"
          src="/img/img-0091-1.png"
        />

        {/* Go to Top */}
        <div className="absolute top-[26948px] left-[615px] [font-family:'Inter',Helvetica] font-normal text-[#afafaf] text-[50px] tracking-[0] leading-[normal] underline">
          go to top
        </div>

        <p className="absolute w-[530px] top-[24813px] left-[-562px] [font-family:'Inter',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[normal]">
          <span className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0]">
            3D motion{" "}
          </span>

          <a
            href="https://drive.google.com/file/d/1TXHcBmPnInrgAekoWRnh9A6pv-G9wUFi/view?usp=drive_link"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="underline">watch full VDO</span>
          </a>
        </p>

        {/* Additional Elements */}
        <div className="absolute w-[1439px] h-[536px] top-[-105px] left-[1481px] bg-[url(/img/copy-1-1.png)] bg-[100%_100%]">
          <div className="top-[325px] left-[84px] text-white text-[150px] absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
            Illustration
          </div>
        </div>

        <img
          className="absolute w-[158px] h-px top-[4317px] left-[1482px]"
          alt="Line"
          src="/img/line-3.svg"
        />

        <div className="top-[220px] left-[6004px] text-white text-[150px] absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
          VDO
        </div>

        <p className="absolute w-[530px] top-[1859px] left-[6053px] [font-family:'Inter',Helvetica] font-normal text-transparent text-xl text-center tracking-[0] leading-[normal]">
          <span className="font-bold text-black">Editor</span>

          <span className="text-black">
            {" "}
            : Love coder movie
            <br />
          </span>

          <a
            href="https://youtu.be/v69fMz5hDPE?si=dFhM6Lyo6mAAPRyB"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="text-[#0099f9] underline">watch full movie</span>
          </a>
        </p>

        <img
          className="absolute w-[280px] h-[158px] top-[931px] left-[6053px] aspect-[1.78] object-cover"
          alt="Screenshot"
          src="/img/screenshot-2025-09-05-083339-1.png"
        />

        {/* Component Variants Section */}
        <div className="absolute w-[1485px] h-[310px] top-[422px] left-[-1819px]">
          <div className="absolute w-[329px] h-[304px] top-0 left-0 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            <div className="top-5 absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="relative w-[289px] h-[121px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-[29px] left-[72px] text-black text-3xl absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    Illustration
                  </div>
                </div>
              </div>
            </div>

            <div className="top-[162px] absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="relative w-[289px] h-[121px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-[#0099f9] border border-solid border-[#d9d9d9]" />

                  <div
                    className="w-[214px] top-[29px] left-[72px] text-white text-3xl
 absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]"
                  >
                    Illustration
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute w-[329px] h-[304px] top-0 left-[289px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            <img
              className="top-5 absolute w-[289px] h-[122px] left-5"
              alt="Property default"
              src="/img/group-10.svg"
            />

            <img
              className="top-[162px] absolute w-[289px] h-[122px] left-5"
              alt="Property"
              src="/img/property-1-variant2.svg"
            />
          </div>

          <div className="absolute w-[329px] h-[304px] top-0 left-[578px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            <div className="top-5 absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="w-[289px] h-[122px]">
                  <div className="relative h-[121px]">
                    <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                    <div className="absolute w-[214px] top-[29px] left-[34px] [font-family:'Inter',Helvetica] font-normal text-black text-3xl text-center tracking-[0] leading-[normal]">
                      {" "}
                      3D
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="top-[162px] absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="w-[289px] h-[122px]">
                  <div className="relative h-[121px]">
                    <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-[#0099f9] border border-solid border-[#d9d9d9]" />

                    <div className="w-[214px] top-[29px] left-[34px] text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal text-white tracking-[0] leading-[normal]">
                      {" "}
                      3D
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[329px] h-[310px] top-0 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff] absolute left-[867px]">
            <div className="absolute w-[289px] h-[125px] top-5 left-5">
              <div className="h-[125px]">
                <div className="relative w-[289px] h-[124px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-8 left-[37px] text-black text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    VDO
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute w-[289px] h-[125px] top-[165px] left-5">
              <div className="h-[125px]">
                <div className="relative w-[289px] h-[124px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-[#0099f9] border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-8 left-[37px] text-white text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    VDO
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute w-[329px] h-[304px] top-0 left-[1156px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            <div className="top-5 absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="relative w-[289px] h-[121px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-white border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-[29px] left-[38px] text-black text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    Other
                  </div>
                </div>
              </div>
            </div>

            <div className="top-[162px] absolute w-[289px] h-[122px] left-5">
              <div className="h-[122px]">
                <div className="relative w-[289px] h-[121px]">
                  <div className="absolute w-[289px] h-[100px] top-0 left-0 bg-[#0099f9] border border-solid border-[#d9d9d9]" />

                  <div className="w-[214px] top-[29px] left-[38px] text-white text-3xl text-center absolute [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    Other
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
