# Copyright (C) 2016 OpenWrt.org
#
# This is free software, licensed under the Apache License, Version 2.0.

include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-poweroff
PKG_VERSION:=20261231
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0

LUCI_TITLE:=LuCI Support of PowerOff Router
LUCI_PKGARCH:=all
LUCI_DEPENDS:=+luci-base +rpcd

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature