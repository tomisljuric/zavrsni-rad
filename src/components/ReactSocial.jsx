import React, { Component } from "react";
import { FacebookButton } from "react-social";

class ShareButton extends Component {
  render() {
    const url = "https://github.com";
    const appId = "APP_ID";

    return (
      <FacebookButton url={url} appId={appId}>
        {" Share " + url}
      </FacebookButton>
    );
  }
}

export default ShareButton;