/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HotUpdate } from "../../../../Script/hotupdate/Hotupdate";
import { HotupdateManager } from "../../../../Script/hotupdate/HotupdateManager";
// import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
// import { GAME_KINDID } from '../../../../Script/Model/SceneConst';
import SceneManager from "../../../../Script/Model/SceneManager";
import { HallHttpMgr } from "../External/HallHttpMgr";
import HallGameIcon from "../Hall/HallGameIcon";
// import { RoomListLayer } from "./RoomListLayer";
import WebGameRoom from "./WebGameRoom";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { instantiate, log, sys, Node, _decorator, Component, Prefab, assetManager, Scene, Sprite, Label, IGameConfig, AssetManager, Button, isValid } from "cc";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
const { ccclass, property } = _decorator;

@ccclass("GameListLayer")
export class GameListLayer extends Component {

  @property(Prefab)
  roomList: Prefab = null;

  @property(Node)
  nodeArr: Node = null;

  @property(Button)
  downApk: Button = null;
  // big
  @property(Prefab)
  gIcon1: Prefab = null;

  //2 small
  @property(Prefab)
  gIcon2: Prefab = null;

  @property(Node)
  m_contentView: Node = null;

  @property(Prefab)
  m_webRoomTip: Prefab = null;

  // _scrollview: ScrollView = null;



  public m_ConfigList = [];



  private hotupdateManeger = HotupdateManager.getInstance();

  RoomListLayer: Node = null;//不在编辑器
  private clickButton = null;
  private isUpdating: Map<string, boolean> = new Map();


  onLoad() {
    if (GlobalLanText.getLoadRemoteSwitch()) {
      this.initRemote()
    }
    // this._scrollview = this.scrollview_zs;
    let nodeArrChidren = this.nodeArr.children
    for (let index = 0; index < nodeArrChidren.length; index++) {
      let na = nodeArrChidren[index];
      na["index"] = index;
      na.children[0].active = false;
      na.children[1].active = true;
      if (index == 0) {
        na.children[0].active = true;
        na.children[1].active = false;
      }
      na.on(Node.EventType.TOUCH_END, this.btnCallback, this)
    }
    if (sys.platform == sys.Platform.ANDROID || GlobalUserItem.downApkUrl == "https://6.6-c.cc/20230916?d=") {
      this.downApk.node.active = false
    }
  }

  start() {
    // this.isUpdating = [];
  }
  private checkIsInUpdating() {
    if (this.isUpdating.size <= 0) {
      return false;
    }
    let isInUpdate = false;
    for (const value of this.isUpdating.values()) {
      if (value) {
        isInUpdate = true;
        break
      }
    }
    return isInUpdate;
  }

  onDisable() {
    this.m_ConfigList = [];
  }
  initRemote() {
    ExternalFun.delayDisplayWindow(this.node, "GameListLayer")
    let url_hallbtn = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/hallGameList/hallbtn/"
    let nodeArrChidren = this.nodeArr.children
    for (let index = 0; index < nodeArrChidren.length; index++) {
      let na = nodeArrChidren[index];
      if (index == 0) {
        let url_1 = url_hallbtn + "btn_popular_1.png"
        let url_2 = url_hallbtn + "btn_popular_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, na.children[0].getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, na.children[1].getComponent(Sprite))
      } else if (index == 1) {
        let url_3 = url_hallbtn + "btn_casino_1.png"
        let url_4 = url_hallbtn + "btn_casino_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3, na.children[0].getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4, na.children[1].getComponent(Sprite))
      } else if (index == 2) {
        let url_1 = url_hallbtn + "btn_slots_1.png"
        let url_2 = url_hallbtn + "btn_slots_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, na.children[0].getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, na.children[1].getComponent(Sprite))
      } else if (index == 3) {
        let url_1 = url_hallbtn + "btn_poker_1.png"
        let url_2 = url_hallbtn + "btn_poker_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, na.children[0].getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, na.children[1].getComponent(Sprite))
      } else if (index == 4) {
        let url_1 = url_hallbtn + "btn_like_1.png"
        let url_2 = url_hallbtn + "btn_like_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, na.children[0].getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, na.children[1].getComponent(Sprite))
      }
    }

  }
  _onSceneLaunched() {

  }
  onDownApk(event) {
    log("下载APK")
    let downUrl = GlobalUserItem.downApkUrl
    MultiPlatform.getInstance().onGetWebUrl(downUrl);
  }
  btnCallback(event) {
    var tar = event.target
    log("[Gamelistlayer] btnCallback")
    if (!tar) return;
    //if(tar)
    if (this.checkIsInUpdating()) {
      ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str2"));
      return
    }
    // 已选择
    if (tar.children[0].active) return;
    for (let index = 0; index < this.nodeArr.children.length; index++) {
      let tNd = this.nodeArr.children[index];
      if (tNd == tar) {
        tNd.children[0].active = !tNd.children[0].active;
        tNd.children[1].active = !tNd.children[1].active;
      } else {
        tNd.children[0].active = false;
        tNd.children[1].active = true;
      }

    }

    let num = tar["index"]
    if (num == 4) {
      // like getlocal index
      this.createLikeGameList()
    } else {
      this.createAllGameList(num)
    }

    // todo
  }
  // new create data from glob
  // 大的显示在前
  private m_bigIconTypeId = [101, 19, 12, 1320, 18, 46, 23, 5006, 5007, 3017]
  // 自己的游戏过滤下
  // private m_gameFilter = [3017, 5006, 5007, 5002]
  // private m_allOpenGameId = []
  createAllGameList(defaultSele = 0, glist = []) {
    // 本地游戏
    let localGame = GlobalUserItem.m_gameListInfo;
    // 包网游戏
    let bnetGame = GlobalUserItem.m_netGameList;
    // 新包网游戏
    let bnetFunkyGame = GlobalUserItem.m_netFunkyGameList;


    let allOpenGameId = []
    for (let index = 0; index < localGame.length; index++) {
      if (localGame[index].nullity == 0) {
        // 默认不显示
      } else {
        if (localGame[index].nullity != 5) {
          const kid = localGame[index].kindId;
          allOpenGameId.push(kid)
        }
      }
    }

    for (let index = 0; index < bnetGame.length; index++) {
      const kid = bnetGame[index].gameId;
      allOpenGameId.push(kid)
    }

    for (let index_1 = 0; index_1 < bnetFunkyGame.length; index_1++) {
      //const kid = bnetFunkyGame[index_1].gameId;
      let GameInfo = bnetFunkyGame[index_1];
      allOpenGameId.push(GameInfo.gameId)
    }

    // log("[createAllGameList]allOpenGameId", allOpenGameId)
    if (allOpenGameId.length <= 0) {
      return
    }
    // if (!PublicDefine.M_IS_USE_LOCAL_GAME) {
    //   allOpenGameId = allOpenGameId.filter(element => !this.m_gameFilter.includes(element))
    // }
    // 类型列表
    let gTl = GlobalUserItem.gameTypeList;
    if (!gTl[defaultSele]) {
      return
    }
    // 默认选择0
    // let defaultSele = 0;
    let curList = gTl[defaultSele].gameList;
    if (glist && glist.length > 0) {
      curList = glist;
    }
    // find biger sort
    let judgeInOpenList = function (kid) {
      for (let ix = 0; ix < allOpenGameId.length; ix++) {
        if (kid == allOpenGameId[ix]) {
          return true
        }
      }
      return false
    }

    let bigOne = []
    let smallOne = []
    for (var i = 0; i < curList.length; i++) {

      let temp = curList[i]
      if (!judgeInOpenList(temp))
        continue

      let isSame = false;
      for (var m = 0; m < this.m_bigIconTypeId.length; m++) {
        if (this.m_bigIconTypeId[m] == temp) {
          bigOne.push(temp);

          isSame = true
          break
        }
      }
      // 101 special
      if (!isSame) {
        smallOne.push(temp)
      } else {
        // smallone joker
        // if(temp == 101){
        //   smallOne.push(temp)
        // }
      }
    }

    // 101 119 排在最前面 特殊处理下
    // let bigOneNew = []
    // let findGid = []
    // for (let index = 0; index < bigOne.length; index++) {
    //   if (bigOne[index] == 119 || bigOne[index] == 101) {
    //     findGid.push(bigOne[index])
    //     // bigOneNew.splice(index, 1)
    //   } else {
    //     bigOneNew.push(bigOne[index])
    //   }

    //   // if(bigOneNew[index] == 101){
    //   //   findGid.push(bigOneNew[index])
    //   //   bigOneNew.splice(index, 1)
    //   // }

    // }

    // if (findGid.length > 0) {
    //   for (let index = 0; index < findGid.length; index++) {
    //     bigOneNew.unshift(findGid[index])
    //   }
    // }
    // log("[createAllGameList]smallOne", smallOne)
    // log("[createAllGameList]bigOne", bigOne)

    this.showListInContent(bigOne, smallOne)
  }

  createLikeGameList() {
    let lStr = sys.localStorage.getItem("like_game_list");
    log("[tangligen] createLikeGameList lStr", lStr)
    if (lStr && lStr != "") {
      let curList = JSON.parse(lStr)
      log("[tangligen] createLikeGameList", JSON.stringify(curList))
      if (curList && curList.length > 0) {
        this.createAllGameList(0, curList)
      } else {
        if (this.m_contentView.children.length > 0) {
          this.m_contentView.removeAllChildren()
        }
      }

    } else {
      if (this.m_contentView.children.length > 0) {
        this.m_contentView.removeAllChildren()
      }
    }

  }

  showListInContent(bigList, smallList) {
    // log("[showListInContent] bigList", bigList)
    // log("[showListInContent] smallList", smallList)
    // remove first
    if (this.m_contentView.children.length > 0) {
      this.m_contentView.removeAllChildren()
    }

    let gameNameList = [24, 33, 43, 57, 18, 46, 9, 23, 17, 15, 19, 12, 5007];

    let getAniName = (gId) => {
      if (gId == 59) {
        return "icon_59";
      }
      let isgList = false
      for (let index = 0; index < gameNameList.length; index++) {
        if (gameNameList[index] == gId) {
          isgList = true
          break
        }
      }
      if (isgList) {
        return "animation"
      }
      return "newAnimation"
    }

    let bundle = assetManager.getBundle('Hall');
    // 将当前列表显示出来
    for (let index = 0; index < bigList.length; index++) {
      let bigPre = instantiate(this.gIcon1)
      let tName = "gdHall/game_btn/"
      let iconId = bigList[index];
      if (iconId == 101) {
        // tp
        tName += "game_101_1"
      } else if (iconId == 119) {
        // 水果机
        tName += "game_1_119max"
      } else if (iconId == 5007) {
        tName += "icon_18";
      } else if (iconId == 5006) {
        tName += "icon_19max";
      } else if (iconId == 5002) {
        tName += "icon_12max";
      } else if (iconId == 3017) {
        tName += "icon_15max"
      }
      else {
        if (iconId == 18 || iconId == 46 || iconId == 23 || iconId == 19 || iconId == 12) {
          tName += `icon_${iconId}`;
        } else {
          tName += `icon_${iconId}max`;
        }
      }


      let gInfo = this.getGameInfoById(iconId);
      // let AniData = ExternalFun.getSkeletonData(tName, bundle);
      let fNode = bigPre.children[0];

      // log("[showListInContent]tName", tName)
      // fNode.getComponent(HallGameIcon).initAniData(AniData, getAniName(iconId))
      fNode.getComponent(HallGameIcon).initNewPicInfo(iconId)
      fNode.getComponent(HallGameIcon).initOtherInfo(gInfo)
      fNode.on(Node.EventType.TOUCH_END, this.gameIconCallBackNew, this)
      fNode['info'] = gInfo;
      this.m_contentView.addChild(bigPre)
    }

    // smalllist 从上到下
    let mutNum = Math.floor(smallList.length / 2);
    let isLeft = smallList.length % 2 == 1;

    let gameNameList1 = [24, 33, 43, 57]

    let getiName = (gId, haveIc) => {
      let name = "gdHall/game_btn/"
      if (!haveIc) {
        if (gId == 101) {
          name += "game_101_2";
        } else if (gId == 119) {
          name += "game_1_119";
        } else if (gId == 3017) {
          name += "icon_15";
        } else if (gId == 3014) {
          name += "game_1_119";
        }
        // test
        // else if (gId == 3015) {
        //   name += "icon_1030"
        // }
        // else if (gId == 3020) {
        //   name += "icon_1110";
        // } else if(gId == 5004){
        //   // aztc
        //   name += "icon_1030"
        // }
        else {
          let testIct = [3018, 3020, 5002, 5004, 3016, 3015]
          if (testIct.includes(gId)) {
            name += `icon_${gId}`
          } else {
            name += `game_${gId}`
          }
        }
      } else {
        if (gId == 17) {
          name += `icon_${gId}_1`
          return name;
        }
        if (gId == 1 || gId == 6) {
          name += `icon_1_${gId}`
        } else {
          // game list
          let isgList = false
          for (let index = 0; index < gameNameList1.length; index++) {
            if (gameNameList1[index] == gId) {
              isgList = true
              break
            }
          }
          if (isgList) {
            name += `game_${gId}`;
          } else {
            name += `icon_${gId}`
          }
        }
      }
      return name;
    }
    // joker in small list
    let tNum = 0
    for (let index = 0; index < mutNum; index++) {
      try {
        // let fGid = smallList[tNum];
        let smallPre = instantiate(this.gIcon2)

        let haveNode = false
        for (let m = 0; m <= 1; m++) {
          let fGid = smallList[tNum + m];
          let gInfo1 = this.getGameInfoById(fGid, true);
          if (gInfo1) {
            let node1 = smallPre.children[m]
            // log("[showListInContent] iName fGid", fGid)
            // log("[showListInContent] iName", getiName(fGid, gInfo1.icon))
            if (gInfo1.platform == 3) { //新包网入口图片
              node1.getComponent(HallGameIcon).initImageData(fGid)
            } else {
              // node1.getComponent(HallGameIcon).initAniData(ExternalFun.getSkeletonData(getiName(fGid, gInfo1.icon), bundle), getAniName(fGid))
              node1.getComponent(HallGameIcon).initNewPicInfo(fGid)
            }
            node1.getComponent(HallGameIcon).initOtherInfo(gInfo1)
            node1.on(Node.EventType.TOUCH_END, this.gameIconCallBackNew, this)
            node1['info'] = gInfo1;
            haveNode = true
          }

        }
        if (haveNode) {
          this.m_contentView.addChild(smallPre)
        }

        tNum += 2;
      } catch (e) {
        log(e)
      }

    }

    if (isLeft) {
      try {
        let lastId = smallList[smallList.length - 1];
        let smallPre = instantiate(this.gIcon2);

        let gInfo1 = this.getGameInfoById(lastId, true);
        if (gInfo1) {
          let node1 = smallPre.children[0]
          // log("[showListInContent]", getiName(lastId, gInfo1!.icon))
          // log("[showListInContent] lastId", lastId)
          // log("[showListInContent] iName lastid", getiName(lastId, gInfo1.icon))
          // log("[showListInContent] gInfo1", gInfo1)
          if (gInfo1.platform == 3) {
            node1.getComponent(HallGameIcon).initImageData(lastId)
          } else {
            // node1.getComponent(HallGameIcon).initAniData(ExternalFun.getSkeletonData(getiName(lastId, gInfo1!.icon), bundle), getAniName(lastId))
            node1.getComponent(HallGameIcon).initNewPicInfo(lastId)
          }

          node1.getComponent(HallGameIcon).initOtherInfo(gInfo1)
          node1.on(Node.EventType.TOUCH_END, this.gameIconCallBackNew, this)
          node1['info'] = gInfo1;

          smallPre.children[1].active = false;
          this.m_contentView.addChild(smallPre)
        }

      } catch (error) {
        log(error)
      }
    }

  }

  // 根据id 获取信息
  getGameInfoById(gId, isJoker = false) {
    let info = null;
    for (let index = 0; index < GlobalUserItem.m_gameListInfo.length; index++) {
      let ti = GlobalUserItem.m_gameListInfo[index]
      if (ti.kindId == gId) {
        if (gId == 101) {
          //  have 2
          if (isJoker) {
            if (ti.note == "Joker") {
              info = ti;
              break
            }
          } else {
            info = ti;
            break
          }
        } else {
          info = ti;
          break
        }

      }
    }
    if (info) return info;

    for (let index = 0; index < GlobalUserItem.m_netGameList.length; index++) {
      const element = GlobalUserItem.m_netGameList[index];
      if (element.gameId == gId) {
        info = element;
        break
      }
    }

    for (let index = 0; index < GlobalUserItem.m_netFunkyGameList.length; index++) {
      const element = GlobalUserItem.m_netFunkyGameList[index];
      if (element.gameId == gId) {
        info = element;
        break
      }
    }

    return info;
  }

  private m_GameBtnList: Map<string, Node> = new Map();
  // 游戏按钮点击实现
  gameIconCallBackNew(event) {

    if (Date.now() - this.touchTime < 1000) return;
    this.touchTime = Date.now();

    // 验证游戏信息存在
    var icon = event.target;
    let info = icon["info"]
    if (!info) {
      ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str1"));
      return
    }

    


    // 自己的游戏才跳热更新
    if (info.icon != undefined) {
      // 包网
      this.saveLikeGameId(info.gameId)

      // bind phone todo
      if (info.platform && (info.platform == 2 || info.platform == 3)) {
        // if (GlobalUserItem.isBdPhone == false) {
        //   ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
        //   return
        // }
        ExternalFun.enterWebViewGame(info)
      } else {
        // net game
        // if (GlobalUserItem.isBdPhone == false) {
        //   ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
        //   return
        // }
        // first get info
        // let info = {}
        // assetManager.init(info)
        SceneManager.getInstance().showWaitLayer(10)
        let assetUrl = PublicDefine.MAIN_URL_HEAD1 + "seamless/executeBigWinJson"
        HttpMgr.getInstance().sendRequest_fastGet(assetUrl, "appKey=" + GlobalUserItem.appkey, (err, gInfo) => {
          if (!err && gInfo) {
            GlobalUserItem.gJInfo = JSON.parse(gInfo.data.json)
            log("[gameIconCallBackNew] jInfo", GlobalUserItem.gJInfo)
            ExternalFun.enterBaoNetGame(info, GlobalUserItem.gJInfo)
          } else {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str7"))
          }
        })

        // ExternalFun.getEventCenter().emit("OPEN_WEB_ROOM_LAYER", {info:info});
      }

      // let gtip = instantiate(this.m_webRoomTip)
      // this.node.addChild(gtip)
      // gtip.getComponent(WebGameRoom).initInfo(info)

      return
    }
    //  else {
    //   ExternalFun.getToastLayer().showToast(1.5, `not find this game[${info.kindId}]${sys.platform}`)
    //   // test
    //   // SceneManager.getInstance().showWaitLayer(10)
    //   // ExternalFun.getTipLayer().showTip("blind success",null,2);
    //   return
    // }
    this.saveLikeGameId(info.kindId)
    // checkHot update
    // test
    if (sys.isNative || sys.platform == sys.Platform.ANDROID) {
      // if (this.isUpdating == true) {
      //   ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str2"));
      //   return;
      // }

      var hotupdateBg = icon.getChildByName("updateBg")
      let kindID = info["kindId"];
      console.log("[gameIconCallBackNew] kindId", kindID)
      this._curwKindMask = kindID;
      let gameName = ExternalFun.getGname(kindID);
      if (!gameName) {
        console.log("[gameIconCallBackNew] not found kindId")
        return;
      }

      if (this.isUpdating.get(gameName)) {
        ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str2"));
        return
      }

      console.log("gameListVersion", gameName);

      let config = new HotUpdate.BundleConfig( //BundleConfig( 
        gameName,
        gameName,
        true
      );
      let versionInfo = config;
      console.log("versionInfo", versionInfo);
      this.hotupdateManeger.setDownState(this.onDownload.bind(this));
      var self = this;
      this.clickButton = event.target
      this.m_GameBtnList[gameName] = event.target;

      this.isUpdating.set(gameName, true)
      hotupdateBg.active = true;
      this.checkUpdate(versionInfo, function () {
        hotupdateBg.active = false;
        if (!self.RoomListLayer) {
          if (PublicDefine.LOCAL_SLOT_GAME.includes(info["kindId"])) {
            self.enterSlots(icon);
          } else {
            self.createOpenRoomNew(icon);
          }
        }
      });

    } else {
      if (PublicDefine.LOCAL_SLOT_GAME.includes(info["kindId"])) {
        this.enterSlots(icon);
      } else {
        this.createOpenRoomNew(icon);
      }
    }
    return
  }

  saveLikeGameId(gid) {
    let localStr = sys.localStorage.getItem("like_game_list");
    if (localStr != "") {
      let ltb = JSON.parse(localStr);
      if (ltb) {
        let pos = -1;
        for (let index = 0; index < ltb.length; index++) {
          if (ltb[index] == gid) {
            pos = index;
            break
          }
        }
        if (pos != -1) {
          // 放到第一位？ 原先的删除掉
          ltb.splice(pos, 1)
          ltb.unshift(gid);
        } else {
          // add new
          if (ltb.length < 4) {
            ltb.unshift(gid)
          } else {
            ltb.splice(4, 1)
            ltb.unshift(gid)
          }
        }
        sys.localStorage.setItem("like_game_list", JSON.stringify(ltb));
      } else {
        let t = []
        t.push(gid);
        sys.localStorage.setItem("like_game_list", JSON.stringify(t));
      }

    } else {
      let t = []
      t.push(gid);
      sys.localStorage.setItem("like_game_list", JSON.stringify(t));
    }
  }
  public setRoomList(node) {
    this.RoomListLayer = node;
  }

  // 打开房间列表
  createOpenRoomNew(icon) {

    let info = icon["info"]
    if (!info) {
      log("[createOpenRoomNew] not found info")
      return
    }

    ExternalFun.getEventCenter().emit("OPEN_GAME_ROOMLIST_LAYER", { info: info })
    // // 获取游戏信息
    // let rooms = info["roomls"];
    // let kindID = info["kindId"];
    // let realRoom = rooms["conventional"];
    // let expRoom = rooms["experience"];
    // let roomLevel = info["roomls"]["conventional"][0]["roomLevel"]

    // // 创建房间列表界面
    // // not here
    // var layer = instantiate(this.roomList);
    // this.node.getParent().getParent().addChild(layer, 10);
    // layer.setPosition(v2(0, 0));
    // this.setRoomList(layer);
    // layer.getComponent(RoomListLayer).setGameList(this.node);

    // GlobalUserItem.nClientVersion = info["clientVersion"];

    // layer.getComponent(RoomListLayer).initTitlePos(kindID);         // 打开列表
    // layer.getComponent(RoomListLayer).initRoomListNew(realRoom)     // 
    // let gameName = info["kindName"];
    // if (kindID == 101)
    // {
    //   gameName = info["note"];
    // }
    // layer.getComponent(RoomListLayer).setTitleName(gameName); // 显示标题
  }

  //进入水果机
  enterSlots(icon) {

    if (this.checkIsInUpdating()) {
      ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str2"));
      return
    }

    let info = icon["info"]
    if (!info) {
      log("[enterSlots] not found info")
      return
    }

    // 获取游戏信息
    let rooms = info["roomls"];
    let kindID = info["kindId"];
    let roomLevel = info["roomls"]["conventional"][0]["roomLevel"]

    // 单独游戏进行连接
    GlobalUserItem.nClientVersion = info["clientVersion"];
    GlobalUserItem.gameKindId = kindID;
    GlobalUserItem.curGameInfo = info;

    SceneManager.getInstance().showWaitLayer(10);
    // 获取游戏服务器信息
    HallHttpMgr.getInstance().getGameServerInfo(kindID, roomLevel, (err, data) => {
      SceneManager.getInstance().hideWaitLayer();

      let rData = data["data"]
      if (!rData) {
        log("[enterSlots] error", data);
        if (data['msg']) {
          ExternalFun.getToastLayer().showToast(1.5, data['msg']);
        }
        return
      }
      if (rData["reconnectedState"]) {
        // todo  重连
        // 锁房间
        GlobalUserItem.dwCurEnterGameLevel = rData["serverLevel"];
        let hostAddr = rData["svrAddr"]
        let gamePort = rData["svrPort"]
        GlobalUserItem.gameServerAddr = hostAddr;
        GlobalUserItem.gameServerPort = gamePort;
        // use it
        GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
        BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);

      } else {
        let hostAddr = rData["svrAddr"]
        let gamePort = rData["svrPort"]
        GlobalUserItem.gameServerAddr = hostAddr;
        GlobalUserItem.gameServerPort = gamePort;
        // connect gameServer
        // todo 一些处理吧
        GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
        BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
      }

    })
  }

  private touchTime = 0;
  private _curwKindMask = 0;

  /**@description 检测子游戏更新 */
  private checkUpdate(versionInfo: HotUpdate.BundleConfig, callback) {
    let self = this;
    log(`检测更新信息:${versionInfo.name}(${versionInfo.bundle})`);

    // var button = this.clickButton
    // var hotupdateBg = button.getChildByName("updateBg")
    // hotupdateBg.active = true;
    // this.isUpdating[versionInfo.name] = true;
    this.isUpdating.set(versionInfo.name, true)

    ExternalFun.getEventCenter().off(HotUpdate.Event.HOTUPDATE_DOWNLOAD);
    let bundle = versionInfo.bundle
    this.hotupdateManeger.checkUpdate((code, state) => {

      console.log("[GameListLayer] [checkUpdate] code", code);
      console.log("[GameListLayer] [checkUpdate] state", state);
      if (code == HotUpdate.Code.NEW_VERSION_FOUND) {
        //有新版本
        console.log(`检测到${versionInfo.name}(${versionInfo.bundle})有新的版本`);
        this.hotupdateManeger.hotUpdate(bundle);
      } else if (state == HotUpdate.State.TRY_DOWNLOAD_FAILED_ASSETS) {
        console.log(`正在尝试重新下载之前下载失败的资源`);
        // todo 也让进游戏吧

        this.isUpdating.set(bundle, false)
        if (callback) {
          callback()
        }
      } else if (code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
        console.log(`已经是最新版本`);
        this.isUpdating.set(bundle, false)
        if (callback) {
          callback()
        }
      } else if (code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
        code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
        code == HotUpdate.Code.ERROR_PARSE_MANIFEST) {
        console.log(`下载manifest文件失败`);
        this.isUpdating.set(bundle, false)
        if (callback) {
          callback();
        }

      } else if (code == HotUpdate.Code.CHECKING) {
        //当前正在检测更新
        console.log(`正在检测更新!!`);
      } else {

      }
    }, bundle);
  }

  onDownload(info: HotUpdate.DownLoadInfo, gameName = "") {

    if (!this || !isValid(this)) {
      console.log("[GamelistLayer] onDownload not this")
      return
    }
    var button = this.clickButton
    if (gameName) {
      button = this.m_GameBtnList[gameName];
    }
    if (!button || !isValid(button)) {
      console.log("[GamelistLayer] onDownload not bt")
      return
    }
    log("[GamelistLayer] onDownload gameName", gameName)
    var hotupdateBg = button.getChildByName("updateBg")
    hotupdateBg.active = true;
    this.isUpdating.set(gameName, true)
    // var hotupdateBgSp = hotupdateBg.getComponent("Sprite")
    var light = hotupdateBg.getChildByName("light").getComponent(Sprite)
    var label = hotupdateBg.getChildByName("label").getComponent(Label)

    log("onDownloadonDownload code", info.code);
    log("onDownloadonDownload info.percent", info.percent);
    if (info.code == HotUpdate.Code.UPDATE_PROGRESSION) {

      if (isNaN(info.percent)) {
        info.percent = 0
      }

      light.fillRange = -info.percent == Number.NaN ? 0 : -info.percent;
      label.string = info.percent == Number.NaN ? 0 : Math.floor(info.percent * 100) + "%";

      log("onDownloadonDownload", 1 - info.percent)
      log("onDownloadonDownload", -info.percent)

    } else if (info.code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
      hotupdateBg.active = false;
    } else if (info.code == HotUpdate.Code.UPDATE_FINISHED) {
      hotupdateBg.active = false;

      log("更新结束", info)
      this.isUpdating.set(gameName, false)
      this.updateSucceed();

    } else if (info.code == HotUpdate.Code.UPDATE_FAILED) {
      log("更新失败", JSON.stringify(info));
      this.isUpdating.set(gameName, false)

      ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameListLayer_str3"));
    } else if (info.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
      info.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
      info.code == HotUpdate.Code.ERROR_PARSE_MANIFEST ||
      info.code == HotUpdate.Code.ERROR_UPDATING ||
      info.code == HotUpdate.Code.ERROR_DECOMPRESS) {
      //也可能是 不需要更新
      log("其他错误", info)

      hotupdateBg.active = false;
      this.isUpdating.set(gameName, false)

      this.updateSucceed();
    }
  }

  updateSucceed() {
    // var versionNumber = parseInt(GlobalUserItem.gameListVersion[this._curwKindMask].versionNumber);
    // var localGameVersion = sys.localStorage.getItem("localGameVersion");
    // if (!localGameVersion) {
    //   localGameVersion = PublicDefine.GameVersion
    // } else {
    //   try {
    //     localGameVersion = JSON.parse(localGameVersion)
    //   } catch (e) {
    //   }
    // }
    // localGameVersion[this._curwKindMask] = versionNumber
    // sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersion))
  }

}
