document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  const fontFamilyVar = "--font-family-var";
  const robotoBold = getComputedStyle(html)
    .getPropertyValue(fontFamilyVar)
    .trim();

  const rootBgColor = "--background-color-var";
  const cssBgColor = getComputedStyle(html)
    .getPropertyValue(rootBgColor)
    .trim();

  const body = document.body;

  function bodyMainPropertyToken() {
    (function mainBodyPropertyToken() {
      const eventArray = ["copy", "dragstart", "keydown", "select"];

      const dataStyle = {
        fontFamily: robotoBold,
        background: cssBgColor,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        margin: "0px",
        webkitUserSelect: "none",
        userSelect: "none",
        cursor: "default",
        pointerEvents: "none",
      };

      const propertyBodyMainToken = () => {
        eventArray.forEach((event) => {
          if (!event) return;

          body.addEventListener(event, (e) => e.preventDefault());
        });

        if (robotoBold && cssBgColor) Object.assign(body.style, dataStyle);
      };
      propertyBodyMainToken();
    })();
  }
  bodyMainPropertyToken();

  const $ = (id) =>
    document.getElementById(id) || document.querySelector("#" + id);

  const mainDiv = $("mainContainerId");

  function mainDivToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: "none",
      userSelect: "none",
      cursor: "default",
      pointerEvents: "none",
    };

    eventArray.forEach((event) => {
      if (!event) return;

      mainDiv.addEventListener(event, (e) => e.preventDefault());
    });

    if (robotoBold) Object.assign(mainDiv.style, dataStyle);
  }
  mainDivToken();

  const backgroundImgDiv = $("backgroundImgContainerId");
  const backgroundImg = $("backgroundImgId");

  function bgImgToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: "none",
      userSelect: "none",
      cursor: "default",
      pointerEvents: "none",
    };

    [backgroundImgDiv, backgroundImg].forEach((el) => {
      if (!el) return;

      eventArray.forEach((ev) => {
        if (!ev) return;

        el.addEventListener(ev, (e) => e.preventDefault());
      });

      if (robotoBold) Object.assign(el.style, dataStyle);
    });
  }
  bgImgToken();

  const spotifyImgDiv = $("spotifyImgContainerId");
  const spotifyImg = $("spotifyImgId");

  function spotifyImgToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: "none",
      userSelect: "none",
      cursor: "default",
      pointerEvents: "none",
    };

    [spotifyImgDiv, spotifyImg].forEach((el) => {
      if (!el) return;

      eventArray.forEach((ev) => {
        if (!ev) return;

        el.addEventListener(ev, (e) => e.preventDefault());
      });

      if (robotoBold) Object.assign(body.style, dataStyle);
    });
  }
  spotifyImgToken();

  const spotifyMainDiv = $("spotifyMainContainerId");
  const spotifyQrCodeDiv = $("spotifyQrCodeContainerId");
  const spotifyIconDiv = $("spotifyIconContainerId");

  function spotifyQrCodeToken() {
    const elementArray = [spotifyMainDiv, spotifyQrCodeDiv, spotifyIconDiv];
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) Object.assign(element.style, dataStyle);
    });

    const spotifyQrCode = new QRCode(spotifyQrCodeDiv, {
      text: "https://open.spotify.com/user/21lm53rvk7ytudjf47f3zvoaa",
      width: 280,
      height: 280,
      colorDark: "rgb(255, 255, 255)",
      colorLight: "rgb(0, 0, 0)",
      correctLevel: QRCode.CorrectLevel.H,
    });

    setTimeout(() => {
      spotifyIconDiv.style.cssText = `
        background: linear-gradient(135deg, rgb(29, 185, 84), rgb(30, 215, 96));
        border-radius: 12px;
        box-shadow: 0 0 20px rgba(29, 185, 84, 0.8),
        0 0 40px rgba(30, 215, 96, 0.6),
        0 4px 12px rgba(0, 0, 0, 0.3);
      `;

      spotifyIconDiv.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" fill="rgb(255, 255, 255)" viewBox="0 0 16 16" style="filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.8))">
          <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a.5.5 0 0 1-.686.165c-1.879-1.147-4.243-1.407-7.028-.77a.499.499 0 0 1-.222-.973c3.048-.696 5.662-.397 7.77.892a.5.5 0 0 1 .166.686m.979-2.178a.624.624 0 0 1-.858.205c-2.15-1.321-5.428-1.704-7.972-.932a.625.625 0 0 1-.362-1.194c2.905-.881 6.517-.454 8.986 1.063a.624.624 0 0 1 .206.858m.084-2.268C10.154 5.56 5.9 5.419 3.438 6.166a.748.748 0 1 1-.434-1.432c2.825-.857 7.523-.692 10.492 1.07a.747.747 0 1 1-.764 1.288"/>
        </svg>
      `;
    }, 100);
  }
  spotifyQrCodeToken();

  const infoSpotifyDiv = $("infoSpotifyContainerId");
  const infoSpotify = $("infoSpotifyId");

  function infoSpotifyToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    [infoSpotifyDiv, infoSpotify].forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) Object.assign(element.style, dataStyle);
    });
  }
  infoSpotifyToken();
});
