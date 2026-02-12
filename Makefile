include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-intranet-host
PKG_VERSION:=1.0.0
PKG_RELEASE:=1

LUCI_TITLE:=Intranet Host Management
LUCI_DEPENDS:=+luci-base +rpcd-mod-uci +uci +dnsmasq
LUCI_PKGARCH:=all

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature

