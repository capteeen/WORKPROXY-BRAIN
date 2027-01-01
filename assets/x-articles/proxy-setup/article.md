# How to Set Up a Proxy in 3 Ways: Browser, Computer and Phone

A proxy is a server that sits between your device and the websites you visit, so those websites see the proxy's IP address instead of yours. You can use one for privacy, to check how your own website, ads, prices or search results look in another country, or for market research.

## What you need before you start

Get these details from a proxy provider you trust:

**Host:** The proxy server's address.
**Port:** The number used to connect to it, such as 8080.
**Username and password:** Your proxy login, if one is required.
**Protocol:** Usually HTTP or SOCKS5. Use the port your provider gives you for that protocol.

Keep your login private. Unlike a VPN, a basic proxy doesn't encrypt all your traffic, so stick to HTTPS websites.

[IMAGE: proxy-details.jpg]

Before you start, visit ipinfo.io and note your current IP address. Then choose one method.

[IMAGE: three-methods.jpg]

## 1) Use a browser extension

FoxyProxy is a free extension for Chrome and Firefox. It only changes the connection for the browser where you install it.

1) In Chrome, open the Chrome Web Store, find FoxyProxy by Beholder Corporation and select Add to Chrome.
2) Open FoxyProxy from the Extensions menu (the puzzle piece icon), go to Options, then Proxies, and select Add.
3) Give the proxy a name, set Type to HTTP, and enter your host, port, username and password.
4) Select Save, then open FoxyProxy again and choose your new proxy.

Use HTTP here. Chrome doesn't support SOCKS5 proxies that require a username and password.

## 2) Use your computer's system settings

This covers browsers and apps that follow your computer's proxy settings. Some apps ignore them.

**Windows 11**

1) Open Settings, then Network & internet, then Proxy.
2) Under Manual proxy setup, select Set up next to Use a proxy server.
3) Turn it on, enter the host and HTTP port, and select Save.

This form has no username or password fields. If your proxy needs them, enter them when your browser asks.

**macOS**

1) Open the Apple menu, then System Settings, then Network.
2) Select your active connection, such as Wi-Fi, then Details, then Proxies.
3) For HTTP, turn on Web proxy (HTTP) and Secure web proxy (HTTPS). For SOCKS5, turn on SOCKS proxy. Enter the host and port for each option you turn on.
4) If needed, enable "Proxy server requires password" for each one and enter your login.
5) Select OK to save.

## 3) Use your phone's Wi-Fi settings

Use an HTTP proxy on either phone. These settings apply only to the Wi-Fi network you change, not to mobile data, and some apps may ignore them.

**Android**

1) On a Pixel, open Settings, then Network & internet, then Internet.
2) Tap your connected Wi-Fi network, then the Edit (pencil) icon, then Advanced options.
3) Set Proxy to Manual, enter the hostname and port, and tap Save.

Menu names vary on other Android phones. This form doesn't save a username or password. Your browser may ask for them, but some apps won't. Another option is IP whitelisting, where your provider approves your current public IP so you can connect without a login.

**iPhone**

1) Open Settings, tap Wi-Fi, then tap the info icon next to your connected network.
2) Tap Configure Proxy and choose Manual.
3) Enter the host under Server and add the Port.
4) If needed, turn on Authentication and enter your username and password. Tap Save.

## Check that it works and turn it off

Refresh ipinfo.io. You should now see the proxy's IP address and approximate location. If the page won't load, recheck your details and make sure your proxy plan is active.

[IMAGE: check-and-disable.jpg]

To turn it off, choose Disable in FoxyProxy. On Windows, turn off Use a proxy server and save. On a Mac, turn off the proxy options you enabled and select OK. Set the phone's proxy back to None on Android or Off on iPhone, then save.

## Using NodeMaven for a proxy

I use NodeMaven when I want to see the web from another country. It offers residential, mobile and ISP proxies, and its residential proxies cover about 190 countries. In the dashboard, I can pick a country or city and copy the connection details, using either HTTP or SOCKS5.

You can sign up here: https://go.nodemaven.com/CryptoCaptain

CAPTAIN35 gives you 35% off all regular packages.
CAPTAINPLUS gives you 35% additional traffic.

The link above is my referral link.
