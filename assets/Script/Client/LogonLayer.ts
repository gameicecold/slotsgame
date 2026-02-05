import { _decorator, Component, Node, Button, Prefab, Event, sys, profiler, log, assetManager, Label, game, instantiate, screen, v3, debug, logID, director, UITransform, RenderRoot2D, Widget, macro, native, sp, Sprite } from 'cc';
const { ccclass, property } = _decorator;
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { BaseFrame } from "../BaseFrame";
import { AudioPlay } from "../External/AudioPlay";
import { ExternalFun } from "../External/ExternalFun";
import { GlobalTips } from "../External/GlobalTips";
import { MultiPlatform } from "../External/MultiPlatform";
import { HotUpdate } from "../hotupdate/Hotupdate";
import { HotupdateManager } from "../hotupdate/HotupdateManager";
import { GlobalUserItem, LogonInfo, SystemConfig, RegisterRewards } from "../Model/GlobalUserItem";
// import { LogonFrame } from "../Model/LogonFrame";
import { PublicDefine } from "../Model/PublicDefine";
import { SceneConst, TestFunc } from "../Model/SceneConst";
import SceneManager from "../Model/SceneManager";
import { HttpMgr, HttpMgrType } from "../Net/HttpMgr";
import { AccountLayer } from "./AccountLayer";
import { HotUpdateLayer } from "./HotUpdateLayer";
import LoadingLayer from "./LoadingLayer";
import { GlobalLanText } from "../../Script/Lan/GlobalLanText";
import { CONTRY_TAG } from '../Game/Common/CommonConst';
import { GlobalLanResource } from '../Lan/GlobalLanResource';


@ccclass("LogonLayer")
export class LogonLayer extends Component {


   // @property(Node)
   // womenSk: Node = null;

   @property(Node)
   content: Node = null;
   @property(Button)
   btn_wechat: Button = null;
   @property(Button)
   btn_vistor: Button = null;
   @property(Button)
   btn_server: Button = null;
   @property(Node)
   EventCenter: Node = null;
   @property(Node)
   accountLogonNode: Node = null;
   // @property(Prefab)
   // ablicT: Prefab = null;
   @property(Prefab)
   hotUpdateLayerPrefabe: Prefab = null;
   // @property(Prefab)
   // loading_prefab: Prefab = null;

   @property(Node)
   line: Node = null;

   @property(Button)
   service_btn: Button = null

   @property(Prefab)
   servicePre: Prefab = null;

   // @property(Prefab)
   // tstLayer: Prefab = null;

   hotUpdateLayer: Node = null;
   // public logonFrame: LogonFrame = null;
   public gameHotupdate: HotupdateManager = null;
   private buttonState = false;
   private TDOnLoginTime;
   private girlSkPos;

   onLoad() {

      switch (PublicDefine.M_G_LAN_COUNTRY) {
         case CONTRY_TAG.INDIA:
            GlobalLanText.lanDownLoadUrl = "http://18.166.57.187:8001/creator382India/"
            break;
         case CONTRY_TAG.INDONESIA:
            GlobalLanText.lanDownLoadUrl = PublicDefine.MAIN_URL_IS_TEST ? PublicDefine.MAIN_REMOTE_URL_LINK1 : PublicDefine.MAIN_REMOTE_URL_LINK
            break
         case CONTRY_TAG.BRAZIL:
            break
         default:
            break;
      }

      if (GlobalLanText.getLoadRemoteSwitch()) {
         this.initRemote()
         this.initRemoteAni()
         GlobalLanResource.downloadAllResource()
      }

      if(sys.isBrowser){
         try {
            if(window["Adjust"]){
               window["Adjust"].waitForAttribution().then((attr) => {
                  log("[Adjust.waitForAttribution()]", JSON.stringify(attr, undefined, 2)),
                  // GlobalUserItem.aaid = attr["adid"]
                  GlobalUserItem.adjustWeb_aid = attr["adid"]
                  }
               );

               window["Adjust"].waitForWebUUID().then((webUuid) => {
                  GlobalUserItem.adjustWeb_uid = webUuid;
               });
            }
         } catch (error) {
            log("[Logon error]", error)
         }
      }

      // unuse test
      // createForOfIteratorHelperLoose for this function auto general
      macro.SUPPORT_TEXTURE_FORMATS = [".webp", ".astc", ".pvr", ".jpg", ".png", ".pkm", ".jpeg"];
      log("[tangigen] androidH5DeviceId", window["androidH5DeviceId"])
      log("[tangligen] androidH5Param2", window["androidH5Param2"])

      if (MultiPlatform.getInstance().isAndroidH5Platform()) {
         if (window["callAndroidFunction"]) {
            window["callAndroidFunction"]();
         }
      }

      TestFunc.testA()

      ExternalFun.reqFullScreen()
      SceneManager.getInstance().currGameSceneScript = this;
      GlobalUserItem.showLog("[LogonLayer] onConnetSucess")
      GlobalUserItem.nowScene = "login"
      // this.initWrongReport();
      if (GlobalUserItem.firstAPPStart == false) GlobalUserItem.TDOnEvent("activate");
      GlobalUserItem.firstAPPTime = new Date();

      GlobalUserItem.SCENE_TAG = PublicDefine.SCENE_TAG_LOGIN;
      ExternalFun.designFit();
      this.gameHotupdate = HotupdateManager.getInstance()
      // this.getGameHotupdateList();

      this.getGlobalInfo();

      // this.addPresisits();
      if (!GlobalUserItem.bSoundAble) {
         setTimeout(() => {
            AudioPlay.getInstance().pauseMusic()
         }, 100);
      }

      this.initBtnEnable(false);

      // const oldOpen = XMLHttpRequest.prototype.open
      // XMLHttpRequest.prototype.open = function(method: string, url: string | URL, async: boolean, username?: string | null, password?: string | null){
      //    return oldOpen.apply(this, arguments)
      // }


      // 动态的资源 预加载下吧  有bug？
      if (sys.isBrowser) {
         assetManager.loadBundle("Hall", (err, bd) => {
            bd.preloadDir(GlobalLanText.getLoadDir(), (err, info) => {
               log("[LogonLayer] bd.preloadDir images", err)
            })
            bd.preloadScene("Hall", (err, info) => {
               log("[LogonLayer] bd.preloadScene images", err)
            })
         })
      }

      // assetManager.getBundle("Hall").preloadDir("images",()=>{
      //    log("[preloadDir] images finish ???")
      // })
      // director.preloadScene("Hall", (err, sa)=>{
      //    log("[onLoad] err", err)
      // })
      // GlobalUserItem.showLog("[onLoad] loadSceneResourceNoScene")

      // let enterFirstCallBack = function () {
         SceneManager.getInstance().loadSceneResourceNoScene("./", false, () => {
            if (sys.isNative) {
               // jsb.Device.setKeepScreenOn(true);

               // let channelCode_GY = sys.localStorage.getItem('channelCode_GY');
               // if(channelCode_GY){
               //    log("channelCode_GY:"+channelCode_GY);
               //    GlobalUserItem.channelCode = channelCode_GY;
               //    // GlobalUserItem.bGuiYin = true;
               // }

               // 归因信息读取可以修改归因逻辑
               // var campaign = sys.localStorage.getItem('campaign');
               // var network = sys.localStorage.getItem('network');
               // MultiPlatform.getInstance().adjustGuiyinLogic(network,campaign);
            }
            // var info={"trackerName":"Google Ads ACI::RummyFun_inplayable_ga* _代投-mid020-0423_2 (12825407432)::127399473088::Display ","network":"Google Ads ACI","campaign":"RummyFun_inplayable_ga* _代投-mid020-0423_2 (12825407432)","timesub":203596,"info":"tt:vd5y4vk tn:Google Ads ACI::RummyFun_inplayable_ga* _代投-mid020-0423_2 (12825407432)::127399473088::Display  net:Google Ads ACI cam:RummyFun_inplayable_ga* _代投-mid020-0423_2 (12825407432) adg:127399473088 cre:Display  cl: adid:d9044049be5100474c627f4fec7e4228 ct: ca:NaN cc:","channel_split":"RummyFun_inplayable_ga"};
            // var jinfo = JSON.stringify(info);
            // MultiPlatform.getInstance().GuiYinBack(jinfo);

            // if (GlobalUserItem.firstAPPStart == false) GlobalUserItem.TDOnEvent("activate_Loading_node", "getChannalInfoStart");

            // HttpMgr.getInstance().getChannalInfo(GlobalUserItem.channelCode, function () {
            //    // let open = true;
            //    // GlobalUserItem.bGGcheck = open?0:1;
            //    // GlobalUserItem.openaddcash = open?true:false;
            //    // GlobalUserItem.openwithdrawal = open?true:false;
            //    // // GlobalUserItem.openSign = open?1:0;
            //    // GlobalUserItem.openVip7Days = open?1:0;
            //    // GlobalUserItem.bHeadVipTag = open?1:0;
            //    // GlobalUserItem.openCashBack = open?1:0;
            //    // GlobalUserItem.openPaomadeng = open?1:0;
            //    this.afterChannelInfo();
            // }.bind(this));
            // this.getHttpVersion();
            // load resouce second

            // LoadingLayer.getInstance().node1 = ExternalFun.getPrefabNode("loadingLa/loadingLayer");         
            // director.getScene().getChildByName("Root2D").addChild(LoadingLayer.getInstance().node1)
            // LoadingLayer.getInstance().onInit();

            this.addPresisits()
            if (MultiPlatform.getInstance().isAndroidH5Platform()) {
               var self = this;
               if (window["JsAppBridge_adIdMsg"] && (typeof window["JsAppBridge_adIdMsg"]) == "function") {
                  window["JsAppBridge_adIdMsg"]().then(function (result) {
                     // console.log("[tangligen] result", result)
                     self.getGameInfoByHttp();
                  })
               }
            } else {
               this.getGameInfoByHttp();
            }

         });
      // }.bind(this)

      this.initInfo();
      MultiPlatform.getInstance().removeLpg();

      ExternalFun.getEventCenter().on("notFoundUpdate", this.onUpdateNotFound, this);
      
      // GlobalUserItem.setUsePaySDK();

      // log("strC");
      // var strC = `{"code":"0","msg":"success","data":{"serviceurl":null,"shareurl":"https://r.xiaoxiangwan.com/uwLXqu",
      // "operation":{\"openaddcash\":0,\"openwithdrawal\":0,\"bOpenPractice\":1,\"bGGcheck\":1},"channelCode":"rummysocial"}}`;
      // var js = JSON.parse(strC);
      // let ob2 = {ceng2:1,ceng2s:"ss"};
      // let obj = {aa:2,b:3,cc:5,ob2:ob2};

      // let info = JSON.stringify(obj);
      // log(info);

      //GIFCache.getInstance()
      //this.startLoading();

      // let attributedeviceiditem = sys.localStorage.getItem('attributedeviceid');
      // log("sasrgsdg:" + attributedeviceiditem);
      // if (attributedeviceiditem == null) {
      //    HttpMgr.getInstance().sendGYRegister(function (err, attributedeviceid) {
      //       log("sendGYRegister");
      //       GlobalUserItem.attributedeviceid = attributedeviceid;
      //       sys.localStorage.setItem('attributedeviceid', attributedeviceid);
      //       log("sasrgsdg2:" + attributedeviceid);
      //    });
      // } else {
      //    GlobalUserItem.attributedeviceid = attributedeviceiditem;
      // }

      // let TDattributedeviceiditem = sys.localStorage.getItem('TDattributedeviceid');
      // log("sasrgsdg:" + TDattributedeviceiditem);
      // if (TDattributedeviceiditem == null) {
      //    HttpMgr.getInstance().sendGYRegister2(function (err, TDattributedeviceid) {
      //       log("TDsendGYRegister");
      //       GlobalUserItem.TDattributedeviceid = TDattributedeviceid;
      //       sys.localStorage.setItem('TDattributedeviceid', TDattributedeviceid);
      //       log("TDsasrgsdg2:" + TDattributedeviceid);
      //    });
      // } else {
      //    GlobalUserItem.TDattributedeviceid = TDattributedeviceiditem;
      // }
      // ExternalFun.getEventCenter().on("GET_GALLERYIMG_PATH",this.onLogoAdd,this);
      // MultiPlatform.getInstance().getGelleryImgStore();
   }

   initRemote() {
      let url_tfonzt = GlobalLanText.lanDownLoadUrl + "tfonzt/"
      let url_1 = url_tfonzt + "badpcst.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.btn_vistor.node.getComponent(Sprite))
   }
   initRemoteAni() {
      // let url_hall_girl = GlobalLanText.lanDownLoadUrl + "tfonzt/hall_girl"
      // let Spk_1 = this.womenSk.getComponent(sp.Skeleton)
      // Spk_1.node.active = false;
      // ExternalFun.getInstance().loadRemoteSkeleton(url_hall_girl, "hall_girl", Spk_1, "newAnimation", 1, (retNode: Node) => {
      //    retNode.active = true;
      // })
   }
   onUpdateNotFound(e) {
      log("[onUpdateNotFound] 开启更新 hall")
      this.startLoading();
   }
   async alkdk(zipData, jszip, callback = null) {
      const vardd = await jszip.loadAsync(zipData);
      log("adds", vardd);
      if (callback) callback();
   }

   afterChannelInfo() {
      this.getHttpVersion();
   }

   initHotupdate() {
      //怪不得 逻辑在http之前就赋值了 怪不得http传过来的不行
      this.gameHotupdate = HotupdateManager.getInstance()
      this.gameHotupdate.commonHotUpdateUrl = PublicDefine.getHotupdateAddress;

      log("gameHotupdate.commonHotUpdateUrl", this.gameHotupdate.commonHotUpdateUrl)
      this.gameHotupdate.isSkipCheckUpdate = false;
   }

   initWrongReport() {
      let consoleError = window.console.error;
      window.console.error = function () {
         log("WrongReport=======>", JSON.stringify(arguments));
         consoleError && consoleError.apply(window, arguments);
      }
   }

   onLogoAdd(path) {
      log("jinitErr0:");
      // this.initTeture(this.logoSprite, path);
   }

   initInfo() {
      log("[GlobalLanText.IndiaStr[key]]", GlobalLanText.getStr("logonLayer_string1"))
      this.node.getChildByName("version").getComponent(Label).string = GlobalLanText.getStr("logonLayer_string1") + PublicDefine.Version;

      this.h5HideGuestBtn();
   }

   getHttpVersion() {
      //直接开始游戏看看
      // if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
      //    this.initHotupdate();
      //    this.startHotupdate();
      // } else {
      //    this.startLoading();
      // }
   }

   checkHallVersion(calllback) {
      if (sys.isNative) {
         // new need update
         this.hotUpdateLayer.active = true;
         var loadingLayer = LoadingLayer.getInstance();
         loadingLayer.onComplete();
         let config = new HotUpdate.BundleConfig(
            "Hall",
            "Hall",
            false
         );
         let versionInfo = config;
         log("[checkHallVersion] startCheck")

         this.checkUpdate(versionInfo, function () {
            var loadingLayer = LoadingLayer.getInstance();
            loadingLayer.onComplete(false);
            calllback()
         });
      } else {
         calllback()
      }
   }

   onHallDownload(info: HotUpdate.DownLoadInfo, name = "") {
      var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);

      log("[onHallDownload] info.state", info.state)
      log("[onHallDownload] info.code", info.code)
      if (info.code == HotUpdate.Code.UPDATE_PROGRESSION) {
         log("hotUpdateLayer333")

         this.hotUpdateLayer.active = true;

         log("onDownloadonDownload", info.percent);
         if (info.percent > 0) {
            hotUpdateLayer.showRate(info.percent)
         }
      } else if (info.code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
         log("已经是最新")
         this.hotUpdateLayer.active = false;
         this.loadingInit();
         //this.getGlobalInfo();
         this.startInit();

         this.onConnetSucess();

      } else if (info.code == HotUpdate.Code.UPDATE_FINISHED) {
         // Manager.tips.show(String.format(i18n.alreadyRemoteVersion, this.updateName));
         // this.close();
         log("更新结束", info)
         // let localGameVersion = sys.localStorage.getItem("localGameVersion");
         // var localGameVersionCun = null
         // try {
         //    localGameVersionCun = JSON.parse(localGameVersion)
         //    localGameVersionCun[PublicDefine.wkingMsk_Hall] = parseInt(GlobalUserItem.gameListVersion[PublicDefine.wkingMsk_Hall].versionNumber)
         //    sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersionCun))
         // } catch (e) {

         // }
         GlobalUserItem.m_HallVersion = GlobalUserItem.m_HallNextVersion;

         this.hotUpdateLayer.active = false;
         this.loadingInit();
         //this.getGlobalInfo();
         this.startInit();
         this.onConnetSucess()

      } else if (info.code == HotUpdate.Code.UPDATE_FAILED) {
         log("更新失败", info)
         ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("logonLayer_tip1"), () => {
            game.restart()
         }, 1);
      }
      else if (info.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
         info.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
         info.code == HotUpdate.Code.ERROR_PARSE_MANIFEST ||
         info.code == HotUpdate.Code.ERROR_UPDATING ||
         info.code == HotUpdate.Code.ERROR_DECOMPRESS) {
         log("不需要更新", info)
         // Manager.tips.show(String.format(i18n.updateFaild, this.updateName));
         // this.close();
         // 可能不需要更新
         this.hotUpdateLayer.active = false;
         this.loadingInit();
         //this.getGlobalInfo();
         this.startInit();
         this.onConnetSucess()
      }
   }

   private clearMainHotUpDateInfo() {
      // if(this.gameHotupdate){
      // Hall restart game 生效
      // this.gameHotupdate.destroyAssetsManager(this.gameHotupdate.getCurrentUpdateName())
      // }
   }
   /**
    * @description 检测子游戏更新 
    **/
   private checkUpdate(versionInfo: HotUpdate.BundleConfig, callback) {
      // let self = this;
      log(`checkUpdate 检测更新信息:${versionInfo.name}(${versionInfo.bundle})`);

      ExternalFun.getEventCenter().off(HotUpdate.Event.HOTUPDATE_DOWNLOAD);
      let bundle = versionInfo.bundle
      this.gameHotupdate.checkUpdate((code, state: native.AssetsManager.State) => {

         log("[checkUpdate] versionInfo.name", versionInfo.name)
         log("[LogonLayer] [checkUpdate] code", code);
         log("[LogonLayer] [checkUpdate] state", state)

         if (code == HotUpdate.Code.NEW_VERSION_FOUND) {
            //有新版本
            if (state == native.AssetsManager.State.UP_TO_DATE) {
               log(`checkUpdate${versionInfo.name}[已经更新到最新版本]`)
               this.clearMainHotUpDateInfo()
               if (callback) {
                  callback()
               }
            } else {
               log(`检测到${versionInfo.name}(${versionInfo.bundle})有新的版本`);
               this.gameHotupdate.setDownState(this.onHallDownload.bind(this))
               this.gameHotupdate.hotUpdate(bundle);
            }

         } else if (state == native.AssetsManager.State.FAIL_TO_UPDATE) {
            log(`正在尝试重新下载之前下载失败的资源`);
            // 下载失败也让进游戏把 热更新失败
            this.clearMainHotUpDateInfo()
            if (callback) {
               callback()
            }
         } else if (code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
            log("alreadynewver")
            log(`已经是最新版本`);
            this.clearMainHotUpDateInfo()
            if (callback) {
               callback()
            }

         } else if (code == HotUpdate.Code.UPDATE_FINISHED) {

            log("更新结束");
            this.clearMainHotUpDateInfo()
            if (callback) {
               callback()
            }
         } else if (code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
            code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
            code == HotUpdate.Code.ERROR_PARSE_MANIFEST) {
            log(`下载manifest文件失败`);

            log("hall 不需要更新")
            this.clearMainHotUpDateInfo()
            if (callback) {
               callback();
            }
         }
         else if (code == HotUpdate.Code.CHECKING) {
            //当前正在检测更新
            log(`正在检测更新!!`);
         } else {
            log(`其他问题？？？？!!`);
         }
      }, bundle);
   }

   versionLogic(data) {
      //       GlobalUserItem.TDOnEvent("update");

      //       var newVersion = data.versionName;
      //       var oldVersion = PublicDefine.Version;
      //       var releaseType = data.releaseType == 0 ? 1 : 0;
      //       var updateurl = data.appUrl;

      //       // updateType = 1;
      //       var localMainVersion = sys.localStorage.getItem("old_localMainVersion");
      //       log("[versionLogic] old_localMainVersion", localMainVersion)
      //       if (localMainVersion) {
      //          oldVersion = localMainVersion;
      //          PublicDefine.Version = localMainVersion;
      //       }
      //       //0普通更新 1热更新 2同版本 3高版本 要考虑很老的版本
      //       log("[versionLogic] newVersion", newVersion)
      //       log("[versionLogic] oldVersion", oldVersion)

      //       //0普通更新 1热更新 2同版本 3高版本 要考虑很老的版本
      //       var updateType = ExternalFun.getUpdateType(oldVersion, newVersion);

      //       // 上一个新版本 就是下一个老版本
      //       PublicDefine.LastNewVersion = newVersion;
      //       log("versionLogic")
      //       if (updateType == 1) {
      //          if (sys.isNative) {
      //             // this.onGetVersionInfo();
      //             //热更
      //             this.startHotupdate();
      //          } else {
      //             this.startLoading();
      //          }
      //       } else if (updateType == 0) {
      //          if (sys.isNative) {
      //             //整包热更
      //             ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("logonLayer_tip2"), function () {
      //                MultiPlatform.getInstance().jumpToGoolgePlay(updateurl);
      //             }.bind(this), 1, function () {
      //                //director.end();
      //                game.end();
      //             }.bind(this));
      //             var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
      //             hotUpdateLayer.removeHotPathRes();
      //          } else {
      //             this.startLoading();
      //          }
      //       } else {
      //          this.startLoading();
      //       }
   }

   updateCheck() {

   }

   startHotupdate() {
      //热更不提醒
      var loadingLayer = LoadingLayer.getInstance();
      loadingLayer.onComplete();

      // first from main start
      log("hotUpdateLayer111")
      this.hotUpdateLayer.active = true;
      var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
      hotUpdateLayer.initPanel();
      // hotUpdateLayer.updateInit();

      hotUpdateLayer.startCheck1();
   }

   startLoading() {
      if (GlobalUserItem.firstAPPStart == false) {
         GlobalUserItem.TDOnEvent("login_open", "LoginLayer");
         GlobalUserItem.TDOnEvent("activate_sucess");
      } else {
         GlobalUserItem.TDOnEvent("login_open", "LoginLayer", "LoginLayer-byOut");
      }
      this.TDsendLoadingTime();

      GlobalUserItem.showLog("startLoading111")
      this.TDOnLoginTime = new Date();

      this.hotUpdateLayer.active = false;
      var loadingLayer = LoadingLayer.getInstance();
      loadingLayer.onComplete(false);

      // let timeOutLg = 1000;
      // let hotMng = this.hotUpdateLayer.getComponent(HotUpdateLayer).getHotUpdateMng();
      // if (hotMng && hotMng.checkCallback == null) {
      //    timeOutLg = 0;
      // }

      // setTimeout(()=>{
      //    this.checkHallVersion(() => {
      //       log("startLoading12222")
      //       if(this.hotUpdateLayer){
      //          this.hotUpdateLayer.active = false;
      //       }

      //       this.loadingInit();
      //       //this.getGlobalInfo();
      //       this.startInit();

      //       loadingLayer.onComplete(true);
      //       this.onConnetSucess()
      //    })
      // }, 1000)
      this.checkHallVersion(() => {
         log("[startLoading] checkHallVersion")
         if (this.hotUpdateLayer) {
            this.hotUpdateLayer.active = false;
         }

         this.loadingInit();
         //this.getGlobalInfo();
         this.startInit();

         // loadingLayer.onComplete(true);
         this.onConnetSucess()
      })

      // if (PublicDefine.isSkipHotUp) {
      //    this.hotUpdateLayer.active = false;
      //    this.loadingInit();
      //    //this.getGlobalInfo();
      //    this.startInit();
      //    loadingLayer.onComplete(true);
      //    this.onConnetSucess()
      // } else {
      //    // todo

      //    // var self = this;


      // }


   }

   TDsendLoadingTime() {
      if (GlobalUserItem.firstAPPStart == false) {
         GlobalUserItem.firstAPPStart = true;
         let differenceTime = (new Date().getTime() - GlobalUserItem.firstAPPTime.getTime()) / 1000
         var Interval = ExternalFun.CalculationTimeInterval(differenceTime);

         GlobalUserItem.TDOnEvent("activate_Loading_time", "time", Interval);
      }
   }

   TDsendLoginTime() {
      let differenceTime = (new Date().getTime() - GlobalUserItem.LoginTime.getTime()) / 1000
      var Interval = ExternalFun.CalculationTimeInterval(differenceTime);
      GlobalUserItem.TDOnEvent("login_sucess_time", "time", Interval);
   }

   getGlobalInfo() {
      profiler.hideStats()
      // profiler.showStats()
      // profiler.showStats()
      // GlobalUserItem.getAndroidInfo();
      GlobalUserItem.aaid = MultiPlatform.getInstance().getAAID();
      this.initEvent();
   }

   autoLogin() {
      //sys.localStorage.removeItem('szGameToken');
      var token = sys.localStorage.getItem('szGameToken');
      if (token) {
         //暂时这么做
         log("loginToken", token);
         // var machineID = MultiPlatform.getInstance().getUUID();
         // LogonFrame.getInstance().onTokenLogon(token,machineID);
         MultiPlatform.getInstance().tokenLogin_BigFun(token);
      }
   }

   addPresisits() {
      this.hotUpdateLayer = instantiate(this.hotUpdateLayerPrefabe);
      this.content.addChild(this.hotUpdateLayer);
      if (GlobalUserItem.firstLogon) {
         //在常驻节点上添加loading界面
         // create rootNode
         let rtNode = new Node()
         rtNode.name = "Root2D"
         director.addPersistRootNode(rtNode)
         let uiM = rtNode.addComponent(UITransform)
         // log("[addPresisits] width", uiM.width)
         // log("[addPresisits] height", uiM.height)
         uiM.width = screen.resolution.width
         uiM.height = screen.resolution.height

         rtNode.addComponent(RenderRoot2D)
         let wdt = rtNode.addComponent(Widget)
         wdt.isAlignLeft = true
         wdt.isAlignRight = true;
         wdt.isAlignTop = true
         wdt.isAlignBottom = true;

         // wdt.isStretchHeight = true
         // wdt.target = rtNode.parent;

         // sprite error ??
         // let tstNode = instantiate(this.tstLayer)
         let tstNode = ExternalFun.getPrefabNode("toastla/ToastLayer"); 
         tstNode.name = "ToastLayer"
         rtNode.addChild(tstNode)
         tstNode.active = false;

         //    assetManager.resources.load("loadingLa/loadingLayer", (err) => {
         //       LoadingLayer.getInstance().node1 = ExternalFun.getPrefabNode("loadingLa/loadingLayer");
         //       rtNode.addChild(LoadingLayer.getInstance().node1)
         //       LoadingLayer.getInstance().onInit();
         //   });

         LoadingLayer.getInstance().node1 = ExternalFun.getPrefabNode("loadingLa/loadingLayer");
         rtNode.addChild(LoadingLayer.getInstance().node1)
         LoadingLayer.getInstance().onInit();

         // LoadingLayer.getInstance().node1 = instantiate(this.loading_prefab);
         // rtNode.addChild(LoadingLayer.getInstance().node1)



         var pre = ExternalFun.getPrefabNode("tipla/alepub")
         pre.name = "TipLayer"
         rtNode.addChild(pre)
         GlobalUserItem.firstAdd = true;

         pre.active = false;

         director.addPersistRootNode(this.EventCenter);
      }

      //取消打开其他账户 --林
      //非首次登陆，打开其他账号界面
      // if (!GlobalUserItem.firstLogon) {
      //    var layer = instantiate(this.AllAcountLayer);
      //    this.node.addChild(layer, 10);
      //    layer.setPosition(v3(0, 0))
      // }


      var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
      hotUpdateLayer.setViewFrame(this);
      this.hotUpdateLayer.active = false;

   }

   initEvent() {
      if (ExternalFun.getEventCenter()) {
         //事件监听
         ExternalFun.getEventCenter().on("CAN_LOGON", this.onCanLogon, this);
      }
   }

   loadingInit() {
      //注册切后台相关
      LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_NULL;
      GlobalUserItem.bThirdPartyLogin = false;
      this.btn_vistor.node.active = true;
      if (sys.isNative) {
         // this.btn_wechat.node.active = true;
         // this.btn_Google.node.active = false;
      } else {
         // this.btn_wechat.node.active = true;
         // this.btn_Google.node.active = false;
      }
      // this.btn_server.node.active = GlobalUserItem.bGGcheck ? false : true;

      this.h5HideGuestBtn();
   }

   h5HideGuestBtn() {
      // if(GlobalUserItem.isH5PublishPlatform)
      // {
      //    this.btn_vistor.node.active = false;
      //    this.line.active = false;
      // }
   }

   onCanLogon() {
      LoadingLayer.getInstance().onComplete();
   }

   private onHide(e: any): void {
      if (!GlobalUserItem.isGetAuth) {
         //BaseFrame.getInstance().closeSocketWhenGameHide();
      }
      AudioPlay.getInstance().stopMusic();
   }

   private onShow(e: any): void {
      if (!GlobalUserItem.isGetAuth) {
         //BaseFrame.getInstance().onReconnect();
      }
      // AudioPlay.getInstance().resumeMusic();
   }

   private startInit() {
      // if(true)return;
      // this.logonFrame = LogonFrame.getInstance();
      // this.logonFrame.setViewFrame(this);
      BaseFrame.getInstance().setViewFrame(this);

      // PrivateFrame.getInstance();

      // if (!BaseFrame.getInstance().isSocketContent() && 0 == BaseFrame.getInstance().getreConnetTimes()) {
      //    //ExternalFun.getToastLayer().showToast(2, "您的网络异常，请检查你的网络！");
      //    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("logonLayer_str1"));
      //    BaseFrame.getInstance().setreConnetTimes(-1);
      //    BaseFrame.getInstance().onReconnect();
      // }
   }

   OnClickJumpUrl() {
      HttpMgr.getInstance().getShareUrl(function (req) {
         var ret = JSON.parse(req);
         if (ret.code == 0) {
            // sys.openURL(ret.data.shareUrl);
            MultiPlatform.getInstance().callPayUrl(ret.data.shareUrl)
         }
      });
   }

   OnClickCloseJumpUrl() {
      // this.bannerNode.active = false;
   }

   initBtnEnable(isEnable) {
      // this.btn_vistor.interactable = isEnable;
      this.btn_vistor.node.active = isEnable;

      this.accountLogonNode.getComponent(AccountLayer).pSelect1.active = isEnable;
      this.service_btn.node.active = isEnable;
      // this.btn_wechat.interactable = isEnable;
      // this.btn_Google.interactable = isEnable;
      // this.btn_server.interactable = isEnable;
   }

   private m_waitTimer = null;
   private m_waitCountTime = 0;
   clearAdjustWaitTimer() {
      if (this.m_waitTimer) {
         clearInterval(this.m_waitTimer);
         this.m_waitTimer = null;
      }
      this.m_waitCountTime = 0;
   }

   onConnetSucess() {
      log("[onConnetSucess]")
      if (sys.isNative) {
         // only in native wait adjust info
         SceneManager.getInstance().showWaitLayer()
         let ajInfo = MultiPlatform.getInstance().getAdjustInfo()
         // let ajInfo = MultiPlatform.getInstance().getClipBoardContentInfo()
         log("[onConnetSucess] ajInfo", ajInfo)
         if (ajInfo) {
            this.clearAdjustWaitTimer()
            this.onConnetSucess1()
            return
         }
         // MultiPlatform.getInstance().getClipBoardContentInfo1();

         this.m_waitTimer = setInterval(() => {
            // checkit wait 3s
            // ajInfo = MultiPlatform.getInstance().getClipBoardContentInfo()
            ajInfo = MultiPlatform.getInstance().getAdjustInfo()
            if (ajInfo || this.m_waitCountTime > 3) {
               this.clearAdjustWaitTimer()
               this.onConnetSucess1()
            } else {
               // get again
               // MultiPlatform.getInstance().getClipBoardContentInfo1();
            }
            this.m_waitCountTime += .5;
         }, 500)


      } else {
         this.onConnetSucess1()
      }
   }

   onConnetSucess1() {
      // show loading ? 获取aj 信息有延迟 need wait todo
      log("[onConnetSucess]1")
      // no appfly
      this.initBtnEnable(true);
      this.btn_vistor.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      this.service_btn.node.on(Node.EventType.TOUCH_END, this.serviceBtnCallBack, this);
      // this.btn_wechat.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      // this.btn_Google.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      // this.btn_server.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      SceneManager.getInstance().hideWaitLayer();
      let strN = "auto_logon" + MultiPlatform.getInstance().getAndroidID()
      var isAutoLogon = sys.localStorage.getItem(strN)
      log("[tangligen] isAutoLogon", isAutoLogon)
      if (isAutoLogon && isAutoLogon === "1") {
         let accountStr = sys.localStorage.getItem('LoginPhone' + MultiPlatform.getInstance().getAndroidID());
         log("[onConnetSucess]accountStr", accountStr)
         if (accountStr && accountStr != "") {
            SceneManager.getInstance().showWaitLayer(10)
            HttpMgr.getInstance().sendPhoneLogon(accountStr, "", (err, data) => {
               SceneManager.getInstance().hideWaitLayer()
               log("[onConnetSucess] data", JSON.stringify(data))
               if (err == HttpMgrType.CorrectType) {
                  if (data.code == HttpMgrType.RetCode) {
                     // self.enterPlazaNew(data)
                     // sava account
                     sys.localStorage.setItem('LoginPhone' + MultiPlatform.getInstance().getAndroidID(), accountStr)
                     this.enterPlazaNew(data)

                  } else {
                     // 处理其他错误信息 todo
                     ExternalFun.getToastLayer().showToast(2, data.msg);
                     LoadingLayer.getInstance().onComplete();
                  }
               } else {
                  ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("logonLayer_str2"));
                  // todo
                  LoadingLayer.getInstance().onComplete();
               }
            })
         } else {
            this.loginByGuest();
         }
         // 
      } else {
         // 
         LoadingLayer.getInstance().onComplete();
      }

      // return
      // this.startTimer(() => {
      //    log("startLoad33");
      //    this.initBtnEnable(true);
      //    this.btn_vistor.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      //    this.btn_wechat.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      //    // this.btn_Google.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      //    this.btn_server.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      //    // this.btn_removeUpdate.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);


      //    //todo 自动登录
      //    // var token = sys.localStorage.getItem('szGameToken');
      //    // if (token) {
      //    //    log("token");
      //    //    GlobalUserItem.LoginTime = new Date()

      //    //    this.autoLogin();
      //    // } else {
      //    //    log("token1");
      //    //    LoadingLayer.getInstance().onComplete();
      //    // }
      //    // 自动游客登陆？
      //    var isAutoLogon = sys.localStorage.getItem("auto_logon", false)
      //    log("[tangligen] isAutoLogon", isAutoLogon)
      //    if(isAutoLogon){
      //       this.loginByGuest();
      //    }else{
      //       LoadingLayer.getInstance().onComplete();
      //    }



      //    //todo 将af信息send  autoloin?
      //    // HttpMgr.getInstance().createAFsendTimer();
      // });
   }

   private _wtime = 0;
   private _watiGuiyintimer = null;
   clearWaitGUinTime() {
      if (this._watiGuiyintimer) {
         clearInterval(this._watiGuiyintimer);
         this._watiGuiyintimer = null;
      }
   }

   startTimer(back) {
      //之前加载和热更时间后  等待5s
      log("startTimer");
      if (sys.isNative) {
         MultiPlatform.getInstance().saveRefferInfo();
         var item = sys.localStorage.getItem("afinfo");
         if (!item && !GlobalUserItem.bAFGuyin) {
            this.clearWaitGUinTime();
            SceneManager.getInstance().showWaitLayer(20);
            this._watiGuiyintimer = setInterval(() => {
               MultiPlatform.getInstance().saveRefferInfo();
               if (GlobalUserItem.bAFGuyin || this._wtime > 5) {
                  if (back) back();
                  SceneManager.getInstance().hideWaitLayer();
                  this.clearWaitGUinTime();
               }
               log("test");
               this._wtime += 0.5;
            }, 500);
         } else {
            if (back) back();
         }
      } else {
         if (back) back();
      }
   }

   _onSceneLaunched() {

   }

   //总的屏幕适配方法，对游戏场景及所有打开的窗口进行缩放
   private onSizeChanged(e: Event): void {
      log("屏幕大小改变，进行适配");
      this.resizeBg();
   }

   //背景适配
   private resizeBg(): void {

      //       var dht: number = Canvas.instance.designResolution.height;
      //       var dwd: number = Canvas.instance.designResolution.width;

      //       var wd: number = winSize.width;
      //       var ht: number = winSize.height;
      //       var scale = 1;

      //       log(ht, dht)

      //       log("dwd, dht, wd, ht", dwd, dht, wd, ht);
      //       var bg = this.node.getChildByName("bg1").getComponent(Sprite);
      //       if (ht > dht) {
      //          scale = ht / dht;
      //          bg.node.scale = scale;
      //       }
      //       else {
      //          //主视图界面缩放
      //          this.node.getChildByName("nodeUI").scale = ht / dht;

      //          bg.node.scale = Math.ceil(dht / ht) * Math.ceil(dht / ht);
      //          log("适配----------------------》", this.node.scale, bg.node.scale);
      //       }

   }

   loginByGuest() {
      log("[logonLayer] loginByGuest")
      //this.logonFrame.onLogonVistor(uid, "");
      GlobalUserItem.LoginTime = new Date()

      // MultiPlatform.getInstance().guestLogin_BigFun();

      var gustUrl = PublicDefine.MAIN_URL_HEAD + PublicDefine.gustLogin

      // local params = "Mobile=&MachineID=" .. szMachine .. "&channelCode=" .. channelId .. "&data=" .. afdata .. "&appKey=" .. appdf.AppKey

      let sFid = ""
      if (GlobalUserItem.fbclid) {
         sFid = GlobalUserItem.fbclid;
      }

      if (GlobalUserItem.ttclid) {
         sFid = GlobalUserItem.ttclid;
      }

      log("[loginByGuest] sFid", sFid)
      var maid = MultiPlatform.getInstance().getAndroidID()
      // var param = "Mobile=&MachineID=" + maid + "&channelCode=" + MultiPlatform.getInstance().getChannelId()
      //    + "&data=" + normalAppsFlyUid + "&appKey=" + MultiPlatform.getInstance().getAppKey_gust()
      var param = []
      param.push("Mobile=")
      param.push("MachineID=" + maid)
      param.push("channelCode=" + MultiPlatform.getInstance().getChannelId())
      param.push("data=" + MultiPlatform.getInstance().getAfInfo())
      param.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
      param.push("fbclid=" + sFid)
      param.push("uuid=" + GlobalUserItem.webUuid)
      param.push("isvpn=" + MultiPlatform.getInstance().getIsOpenVpn())
      param.push("issimultor=" + MultiPlatform.getInstance().getIsUseSimultor())
      if (sys.isBrowser) {
         param.push("clientUserAgent=" + window.navigator.userAgent)
      }
      if (sys.isNative) {
         param.push("clientUserAgent=" + MultiPlatform.getInstance().getAndroidDeviceDetail())
      }
      // var finalURl = gustUrl + "?" + param
      // gustUrl = "https://m.hotplay3.com/tp//lucyallmain/vsLogin?Mobile=&MachineID=21114B123E2121Eb71363CD1772125&channelCode=GEMIN1_REVIEW&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi"
      // gustUrl = "https://m.lucktp.com/tp//lucyallmain/vsLogin?Mobile=&MachineID=21114B123E2121Eb71363CD1772125&channelCode=GEMIN1_REVIEW&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi"
      // https://m.lucktp.com//lucyallmain/vsLogin?Mobile=&MachineID=21114B123E2121Eb71363CD1772125&channelCode=GEMIN1_REVIEW&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi
      //游客登录

      // console.log("[loginByGuest] gustUrl", gustUrl + "?"+param.join("&"))
      var self = this;
      SceneManager.getInstance().showWaitLayer(10);
      HttpMgr.getInstance().sendRequest_fastGet(gustUrl, param.join("&"), (err, data) => {

         log("[loginByGuest] err", err)
         log("[loginByGuest] data", data)
         SceneManager.getInstance().hideWaitLayer();
         if (!err && data) {
            if (data && data.code == HttpMgrType.RetCode) {
               // 成功后 发送注册事件
               self.enterPlazaNew(data)
               // MultiPlatform.getInstance().setAJEvent(maid)
               // MultiPlatform.getInstance().sendLoginPgFirst(maid)

               // MultiPlatform.getInstance().sendPixelEvent("EVENT_COMPLETE_REGISTRATION")
            } else {
               // 处理其他错误信息 todo
               ExternalFun.getToastLayer().showToast(2, data.msg);
            }
         } else {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("logonLayer_str2"));
         }
      })
   }

   enterPlazaNew(retData) {
      try {
         //player info

         GlobalUserItem.userInfoData = retData.data;
         var uData = GlobalUserItem.userInfoData;
         GlobalUserItem.dwGameID = uData.gameID;
         GlobalUserItem.wFaceID = uData.faceID;
         GlobalUserItem.szNickName = uData.nickName;
         GlobalUserItem.lUserScore = uData.score;
         GlobalUserItem.dwUserID = uData.userID;
         GlobalUserItem.szDynamicPass = uData.dynamicPass;

         GlobalUserItem.dwLockServerID = uData.lockServerId
         GlobalUserItem.dwKindID = uData.kindId

         if (GlobalUserItem.dwLockServerID != 0 && GlobalUserItem.dwKindID != 0) {
            log("[enterPlazaNew] roomServer", uData["roomServer"]);
            if (uData["roomServer"]) {
               GlobalUserItem.gameServerAddr = uData["roomServer"]["svrAddr"];
               GlobalUserItem.gameServerPort = uData["roomServer"]["svrPort"];

               GlobalUserItem.gameKindId = uData["roomServer"]["kindId"]

               GlobalUserItem.dwCurEnterGameLevel = uData["roomServer"]["serverLevel"];
               GlobalUserItem.H5ServerAddr = uData["roomServer"].h5ServerAddr
            }
         }

         GlobalUserItem.gameLogonTimes = uData.gameLogonTimes || 1
         GlobalUserItem.packageGoHomeCnt = uData.packageGoHomeCnt || 1
         this.GetNewVipLevel();
         // 进入大厅前需要获取游戏基本信息
         // this.getGameInfoByHttp();

         this.enterPlaza()
      } catch (e) {
         log("[login back] error", e)
      }

   }

   _onOpen(e) {
      log("--------_onOpen-----");
   }

   btnCallback(event) {
      log("btnCallback event");
      var button = event.target;
      var btn = button.getComponent(Button);
      if (!btn.interactable) return;
      if (this.buttonState == true) {
         return;
      }
      this.buttonState = true
      this.scheduleOnce(() => {
         this.buttonState = false
      }, 0.3);
      if (button == this.btn_server.node) {
         GlobalUserItem.TDOnEvent("service_click", "scene", "Login");

         log("btnCallback btn_server!!");
         var name = `chanel:${GlobalUserItem.channelCode}`;
         var userId = "";
         //MultiPlatform.getInstance().onServeceBack(name,userId);
         if (GlobalUserItem.kefuType == 1) {
            MultiPlatform.getInstance().onCustomZendesk("");
         } else {
            MultiPlatform.getInstance().onCustomWhatsApp();
         }

         MultiPlatform.getUMEvent().UMAppEvent("ServiceClick");
      }
      else if ((button == this.btn_vistor.node)) {
         // GlobalUserItem.TDOnEvent("login_click_visitor", "paytype", "100");
         if (!this.accountLogonNode.getComponent(AccountLayer).isSelectPolicy()) {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str2"));
            return
         }
         this.loginByGuest();
      }
      else if ((button == this.btn_wechat.node)) {
         log("Logon WX------------------->");
         GlobalUserItem.TDOnEvent("login_click_fb");

         // if (!this.checkAgree.isChecked) {
         //    return;
         // }

         //  if (sys.platform == sys.WECHAT_GAME) {
         //     return;
         //  }


         GlobalUserItem.LoginTime = new Date()

         if (sys.isNative) {
            //FB登陆
            GlobalUserItem.isGetAuth = true;
            //MultiPlatform.getInstance().FacebookLogin();
            SceneManager.getInstance().showWaitLayer(6);
            MultiPlatform.getInstance().FBLogin_BigFun();

         }
         else {
            if (null == GlobalUserItem.wechatInfo) {
               log("Logon WX1------------------->");
            }
            else {
               //微信账号登陆
               log("Logon WX2------------------->");
               if (GlobalUserItem.wechatInfo) {
                  //微信登陆
                  // this.logonFrame.onLogonWechat();
               }
            }
         }
         //log("Logon WX3------------------->");
         //log("isBrowser",sys.isBrowser);
         if (sys.isBrowser) {

            var url = "https://www.facebook.com/v7.0/dialog/oauth";
            //var url = "https://graph.facebook.com/oauth/authorize";
            var data = Object.create(null);
            data.client_id = "278497973547084";
            //data.redirect_uri = "https://localhost:7456/code";
            data.redirect_uri = "https://tp2.xiaoxiangwan.com";
            //data.redirect_uri = "https://bigfun.xiaoxiangwan.com/code";
            //data.display = "popup";
            data.state = "jizhuan";
            data.scope = "public_profile,email"
            //data.scope="publish_pages,manage_pages,publish_to_groups";
            //data.response_type="token";

            // HttpMgr.getInstance().sendRequset_get(url,data,function(err,ret){
            //    var data =ret;
            //    log("ret:",ret);
            // }.bind(this));
            // log("Logon WX4------------------->");
            // if(window['tesstt']){
            //    log("tesstt");
            //    tesstt();
            // }           
            // //log("Logon WX5------------------->");
            // if(window['Login_FB']){
            //    log("cocos Login_FB");
            //    SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
            //    Login_FB(function(info){
            //       log("FBH5Info,",info);
            //       GlobalUserItem.faceBookInfo = info;
            //       LogonFrame.getInstance().onThirdPartyLogin(PublicDefine.PlatformID_FB);
            //    }.bind(this));
            // }
            //var search = window.location.search;
            // window.android.fbLogin();
         }
      }

      log("btnCallback");
   }

   // 获取游戏配置信息
   getGameInfoByHttp() {
      if (PublicDefine.MAIN_URL_IS_TEST) {

         switch (PublicDefine.M_G_LAN_COUNTRY) {
            case CONTRY_TAG.INDIA:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_CS_IN
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_CS1_IN
               break;
            case CONTRY_TAG.BRAZIL:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_CS
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_CS1
               break
            case CONTRY_TAG.INDONESIA:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_CS_INDONESIA
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_CS1_NDONESIA
               break
            default:
               break;
         }

          GlobalUserItem.appkey = "8888";
     
         // if(PublicDefine.M_IS_USE_LOCAL_GAME){
         //    GlobalUserItem.appkey = "8888";
         // }
         ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("logonLayer_str4"))
      } else {

         // GlobalUserItem.isH5PublishPlatform = true;
         // PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_ZS;
         // PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_ZS1;

         switch (PublicDefine.M_G_LAN_COUNTRY) {
            case CONTRY_TAG.INDIA:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_ZS_IN
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_ZS1_IN;
               break;
            case CONTRY_TAG.BRAZIL:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_ZS
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_ZS1
               break
            case CONTRY_TAG.INDONESIA:
               PublicDefine.MAIN_URL_HEAD = PublicDefine.MAIN_URL_HEAD_ZS_INDSIA
               PublicDefine.MAIN_URL_HEAD1 = PublicDefine.MAIN_URL_HEAD_ZS1_INDSIA
               break
            default:
               break;
         }

         // GlobalUserItem.appkey = "b90008";
         GlobalUserItem.appkey = "egp0005";
      //   GlobalUserItem.appkey = "1001";

      }

      if (sys.platform == sys.Platform.ANDROID) {
         let adAppkey = MultiPlatform.getInstance().getAndroidAppKey()
         if (adAppkey) {
            GlobalUserItem.appkey = adAppkey;
         }
      }

      GlobalUserItem.setFTAInfo();


      let devicedid = MultiPlatform.getInstance().getAndroidID();
      let advertisingid = GlobalUserItem.aaid;
      let appsflyerUid = MultiPlatform.getInstance().getAppsFlyerUID();
      let afdata = MultiPlatform.getInstance().getReferrer2();

      let param = "route=Init&TypeID=2&machineCode=" + devicedid + "&appKey=" + MultiPlatform.getInstance().getAppKey_gust();

      // 是否使用vpn 和是否使用模拟器
      // let isOpenVpn = MultiPlatform.getInstance().getIsOpenVpn()
      // let isSimultor = MultiPlatform.getInstance().getIsUseSimultor()
      // // vpn 和 模拟器的检测
      // log("[getGameInfoByHttp] isOpenVpn", isOpenVpn)
      // log("[getGameInfoByHttp] isOpenVpn2", isSimultor)
      // param = param + `&isvpn=${isOpenVpn}&issimultor=${isSimultor}`
      // adjustinfo
      if (MultiPlatform.getInstance().isAndroidH5Platform()) {
         // window["JsAppBridge_adIdMsg"]();
         // 异步 time out deal it
         if (window["androidH5adjustInfo"]) {
            let adjInfo = JSON.parse(window["androidH5adjustInfo"])
            // console.log("[tangligen] adjInfo", adjInfo)
            // console.log("[tangligen] adjInfo adjust_channelid", adjInfo["adjust_channelid"])
            // console.log("[tangligen] adjInfo adid", adjInfo["adid"])
            // console.log("[tangligen] adjInfo system", adjInfo["system"])

            // console.log("[adjInfo]", adjInfo)
            // param = param + "&adjust_channelid=" + adjInfo["adjust_channelid"];
            afdata = afdata + adjInfo["adjust_channelid"];

            // param = param + "&adid=" + adjInfo["adid"];
            afdata = afdata + "(*)" + "adid(=)" + adjInfo["adid"];

            // param = param + "&system=" + adjInfo["system"];
            afdata = afdata + "(*)" + "system(=)" + adjInfo["system"];
         }

      } else {
         //其他af额外数据往后追加 
         if (advertisingid != "") {
            param = param + "&gpsadid=" + advertisingid;
            afdata = afdata + "(*)" + "gpsadid(=)" + advertisingid;
         }
         else {
            param = param + "&gpsadid=" + "null";
            afdata = afdata + "(*)" + "gpsadid(=)" + "null";
         }

         if (appsflyerUid != "") {
            param = param + "&appsflyerUid=" + appsflyerUid;
            afdata = afdata + "(*)" + "appsflyerUid(=)" + appsflyerUid;
         }
         else {
            param = param + "&appsflyerUid=" + "null";
            afdata = afdata + "(*)" + "appsflyerUid(=)" + "null";
         }
      }

      param = param + "&data=" + afdata;
      // 组合一下吧
      let httphdUrl = PublicDefine.MAIN_URL_HEAD + PublicDefine.getGameList;
      SceneManager.getInstance().showWaitLayer(10)
      HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
         SceneManager.getInstance().hideWaitLayer()
         log("[getGameInfoByHttp] err", err)
         log("[getGameInfoByHttp] pInfo", pInfo)
         if (err) {
            log("[getGameInfoByHttp] err")
            if (pInfo && pInfo.msg) {
               ExternalFun.getToastLayer().showToast(2, pInfo.msg)
            }
            return
         } else {
            if (!pInfo.data && pInfo.msg) {
               ExternalFun.getToastLayer().showToast(2, pInfo.msg)
               return
            }
         }
         try {
            let rData = pInfo.data;
            if (rData.valid) {
               // 存储获得的信息
               GlobalUserItem.hallMainInfo = rData;
               //APK包下载地址
               GlobalUserItem.downApkUrl = rData.pack_downloadUrl || ""

               //游戏列表 本地游戏列表
               let gameList = rData.gamelist
               GlobalUserItem.firstInitScore = rData.initScore || 0
               GlobalUserItem.m_gameListInfo = gameList || [];
               // new 全游戏列表 影响每个列表下显示什么游戏的  大图标游戏显示在前
               GlobalUserItem.gameTypeList = rData['gameTypeList'] || [];
               //包网游戏
               GlobalUserItem.m_netGameList = rData["netGameList"] || [];
               //新包网游戏
               GlobalUserItem.m_netFunkyGameList = rData["funkyGameList"] || [];
               if(GlobalUserItem.m_netFunkyGameList.length > 0){
                  GlobalUserItem.m_netFunkyGameList.forEach(element =>{
                     element.icon = "icon_"+element.gameId
                  })
               }
               GlobalUserItem.bindphonereward = rData["bindMobilePhoneAsAGift"] || 0

               GlobalUserItem.minaddcashward = rData["minPullAmount"]
               
               // 谷歌开关，adState字段和whitePackageSwitch字段等于0为a面，等于1为b面
               let abSwitch = Number(rData.whitePackageSwitch) == 0
               GlobalUserItem.bGGcheck = abSwitch ? 1 : 0;
               log("[getGameInfoByHttp] GlobalUserItem.bGGcheck", GlobalUserItem.bGGcheck)
               if (abSwitch == false) {
                  //ab开关为B面
                  GlobalUserItem.bGGcheck = (Number(rData.adState) == 0) ? 1 : 0;
               }

               // 调试进A面，1是a面
               // if (sys.platform != sys.Platform.ANDROID) {
               GlobalUserItem.bGGcheck = 0
               // }

               if (GlobalUserItem.bGGcheck) {
                  // A面，隐藏账号登录
                  this.accountLogonNode.active = false;
               }

               // 支付 head
               GlobalUserItem.sPayDomain = rData.pay;

               // 游客登录开关 0有游客登录按钮，1没有游客登录按钮
               GlobalUserItem.bOpenGuestLogon = rData.noguestbtn == 0
               // 获取是否提现版本
               GlobalUserItem.bOpenFaceBookLogon = Number(rData.withdrawFlag) == 0
               // 是否是有UPI提现功能
               GlobalUserItem.bOpenUpi = Number(rData.uPISwitch) == 0
               // 是否是真打赏
               GlobalUserItem.bOpenRealTip = Number(rData.rewardFlag) == 0
               // 是否上报错误: 1代表上报错误
               GlobalUserItem.bSendError = Number(rData.errorSend) == 1
               // 机器人头像地址
               if (typeof rData.picUrl == "string" && rData.picUrl.length > 0) {
                  GlobalUserItem.sRobotHeadUrlPath = rData.picUrl;
                  if (GlobalUserItem.sRobotHeadUrlPath.slice(-1) != "/") {
                     GlobalUserItem.sRobotHeadUrlPath = GlobalUserItem.sRobotHeadUrlPath + "/";
                  }
               }
               if (rData["game_res_downloadUrl"] && rData["game_res_downloadUrl"].length > 0) {
                  PublicDefine.getHotupdateAddress = rData["game_res_downloadUrl"][0]
               }
               if (PublicDefine.getHotupdateAddress.slice(-1) != "/") {
                  PublicDefine.getHotupdateAddress = PublicDefine.getHotupdateAddress + "/"
               }
               log("[PublicDefine.getHotupdateAddress]", PublicDefine.getHotupdateAddress)
               if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
                  this.initHotupdate();
                  this.startHotupdate();
               } else {
                  this.startLoading();
               }
               //
               this.accountLogonNode.getComponent(AccountLayer).initFirstInitScore()
            } else {
               log("[getGameInfoByHttp] not ok")
               // ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("logonLayer_str5"));
               ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("logonLayer_str5"), () => {
                  log("request again?")
                  this.getGameInfoByHttp()
               }, 1)
            }

            // this.onConnetSucess();
         } catch (e) {
            log("[getGameInfoByHttp] error", e)
         }
      })

   }

   // 进入大厅
   enterPlaza() {
      log("[enterPlaza]")
      if (this.hotUpdateLayer) {
         this.hotUpdateLayer.active = false;
      }
      this.countLoginTime()

      // if (GlobalUserItem.bGGcheck)
      // {
      //    // 进A面
      //    assetManager.loadBundle("smallGame/game1", (err, bundle) => {
      //       if (!err) {
      //          SceneManager.getInstance().runScene("game1", "images", true, true, bundle);
      //       }
      //    });

      // }else
      // {
      assetManager.loadBundle("Hall", (err, bundle) => {
         log("[enterPlaza] error", err)
         log("[enterPlaza] loadBundle", bundle)
         if (!err) {
            log("hallbd:", bundle)
            SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE, GlobalLanText.getLoadDir(), true, true, bundle);

         }
      });
      // }
   }

   enterPlazaReconnect() {
      log("[enterPlazaReconnect]")
      if (this.hotUpdateLayer) {
         this.hotUpdateLayer.active = false;
      }
      this.countLoginTime()

      assetManager.loadBundle("Hall", (err, bundle) => {
         if (!err) {
            SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE, GlobalLanText.getLoadDir(), true, true, bundle);
         }
      });
      // assetManager.loadBundle("Hall", (err, bundle:AssetManager.Bundle) => {
      //    log("loadBundle", err)
      //    log("loadBundle", bundle)
      //    if (!err) {
      //       log("hallbd:",bundle)
      //       // var aa = bundle.get("dc272c8e6af8e063db531182645f7714");
      //       // let url = url.raw('resources/dc272c8e6af8e063db531182645f7714.bin');
      //       // loader.load({ url: url, type: "binary" }, (err: Error, zipData: ArrayBuffer)=>{
      //       //    log("err", err);
      //       //    log("zipData", zipData);
      //       // });
      //       // resources.load("dc272c8e6af8e063db531182645f7714.bin",(err: Error, zipData: ArrayBuffer)=>{

      //       // });
      //       //BufferAsset dc272c8e6af8e063db531182645f7714.bin
      //       bundle.load("dc272c8e6af8e063db531182645f7714",(err: Error, zipData)=>{
      //          log("err", err);
      //          log("zipData", zipData);
      //          var buffer = zipData._buffer;

      //          var JSZIP = require("jszip");
      //          let jszip = new JSZIP();
      //          if(jszip == null){
      //             log("kongde jszip");
      //          }else{
      //             log("jszip new");
      //          }
      //          this.alkdk(buffer,jszip,()=>{
      //             log("sfdasf");
      //             SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE, "images", true, true, bundle);
      //          });
      //       });

      //    }
      // });
      // }.bind(this))
   }

   countLoginTime() {
      if (this.TDOnLoginTime) {
         let differenceTime = (new Date().getTime() - this.TDOnLoginTime.getTime()) / 1000
         var Interval = ExternalFun.CalculationTimeInterval(differenceTime);

         log("login_stay_time", Interval)
         GlobalUserItem.TDOnEvent("login_stay_time", "time", Interval);
      }

   }

   onclickremote() {
      log("hehefdd");
      var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
      hotUpdateLayer.removeHotPathRes();
   }

   protected onEnable(): void {
      screen.on("window-resize", this.pResize, this)
      screen.on("orientation-change", this.pResize, this)
      screen.on("fullscreen-change", this.pResize, this)
   }

   onDisable(): void {
      ExternalFun.getEventCenter().targetOff(this);

      screen.off("window-resize", this.pResize, this)
      screen.off("orientation-change", this.pResize, this)
      screen.off("fullscreen-change", this.pResize, this)

      this.clearAdjustWaitTimer()
   }

   public pResize() {
      ExternalFun.getInstance().ScreenResize();
   }

   serviceBtnCallBack() {
      log("[serviceBtnCallBack]")

      // ExternalFun.getToastLayer().showToast(1.3,"testsssssssssssss")
      // test
      let per = instantiate(this.servicePre)
      per.setPosition(v3(0, 0, 0))
      this.node.addChild(per)
   }

   GetNewVipLevel()
   {

   HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
      log("============55555=====",info)
      if (!err && info) {
          if (info.code == 200) {
            GlobalUserItem.m_newVipLevel=info.data.currentVipLevel
          }
      } 
  })

}
}
