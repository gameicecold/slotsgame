// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, AssetManager, assetManager, Component, director, log, macro, Node, SceneAsset, Sprite, sys, view } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
// import { SendMsg } from '../../../../net/HttpNet';
import SceneManager from '../../../../Script/Model/SceneManager';
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('WebGameRoom')

export default class WebGameRoom extends Component {

    @property(Node)
    closeBtn: Node = null;

    @property(Node)
    titlePic: Node = null;

    @property(Node)
    cash_btn:Node = null;

    @property(Node)
    prac_btn:Node = null

    @property(Node)
    tipBg:Node = null;

    @property(Node)
    imgtiptitel:Node = null;

    @property(Node)
    inCloseBtn:Node = null;

    @property(Node)
    inOkBtn:Node = null;

    // LIFE-CYCLE CALLBACKS:
    // public m_GameToken = "";
    // async onLoad(){
    //     // just for test
    //     var self = this
    //     SendMsg({url:"https://api.bigwin.money/game/login",data:{head:{demo:false},username:"xiao123",password:"123456"}},function(erro:boolean,data:any){
    //         console.log("data:",data);
    //         let token = data.data.token;
    //         self.m_GameToken = token;
    //         // data.data.game_list.forEach(function(info:any,i:number){
    //         //     let child = children[i];
    //         //     if(!child){
    //         //         child = instantiate(that.clone);
    //         //         that.mParent.addChild(child);
    //         //     }
    //         //     let idKey:Label = child.getChildByName("id").getComponent(Label);
    //         //     idKey.string = info.id.toString();
    //         //     child.attr({"m_game_id":info.id,"m_token":token});
    //         // });
    //     });
    // }

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
     }
    start () {
       
        this.closeBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.cash_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.prac_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        this.inCloseBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.inOkBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
    }
	onDisable(): void {
		ExternalFun.getEventCenter().targetOff(this);
	}
    initRemote(){
        //ExternalFun.delayDisplayWindow(this.node)
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
        //
        let url_1 =  url_NewRoomlist+"bt_cash_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.cash_btn.getComponent(Sprite))
        let url_2 =  url_NewRoomlist+"bt_practice_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.prac_btn.getComponent(Sprite))

        let url_3 =  url_commonnew+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.tipBg.getComponent(Sprite))

        let url_4 =  url_commonnew+"tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.imgtiptitel.getComponent(Sprite))
        
    }

    m_info = null;
    initInfo(info){
        if(info){
            let bundle = assetManager.getBundle('Hall');
            let pN = `gdHall/hallroomlist/game_title_${info.gameId}`
            this.titlePic.getComponent(Sprite).spriteFrame = ExternalFun.getSingleSpriteFrame(pN, bundle);
        }
        // console.log("[initInfo] info", info)
        this.m_info = info;
    }

    btnCallback(event){
        let targ = event.target
        if(targ == this.closeBtn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        }else if(targ == this.cash_btn){

            // check phone bind
            if(GlobalUserItem.isBdPhone == false){
                ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
                this.node.removeFromParent()
                return
            }

            this.reqGotoNetGamebyMode(this.m_info, "false")
        }else if(targ == this.prac_btn){
            this.reqGotoNetGamebyMode(this.m_info, "true")
        }else if(targ == this.inCloseBtn){
            this.tipBg.active = false;

        }else if(targ == this.inOkBtn){
            // add cash
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("addCashLayer");
        }
    }

    // default practice
    reqGotoNetGamebyMode(info, mode = "false"){
        // enter game new version
        this.enterBigNetGame(info, mode)

    }
    // update (dt) {}
    // test get token


    enterBigNetGame(info1, mode){
        // todo
        // get token first
        // 不支持预览模式
        if(!(sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER)){
            ExternalFun.getToastLayer().showToast(1.5, "Not support!")
            return
        }
        let url = PublicDefine.MAIN_URL_HEAD1 + "seamless/generateToken"

        SceneManager.getInstance().showWaitLayer(10)

        HttpMgr.getInstance().sendRequest_fastGet(url, "userId=" + GlobalUserItem.dwUserID,(err, infot)=>{
            if(!err && infot)
            {   
                log("[enterBigNetGame] info", infot)
                if(infot.code == 200){
                    let gameid = info1.gameId + ""
                    // let rgInfo = JSON.parse(infot.data);
                    let rgInfo = infot.data;
                    log("[enterBigNetGame][rgInfo]", rgInfo)
                    let verticalConfig = {
                        testIp:"wss://api.pragmaticalplay.com",
                        testHttpIp:"https://api.pragmaticalplay.com",
                        testRemoteIp:"https://d1qkji6solyz6h.cloudfront.net/LG_FileList",
                        testRemoteRoot:"luck365",
                        // 正式
                        formalIp:"wss://api.pgplay.games",
                        formalHttpIp:"https://api.pgplay.games",
                        formalRemoteIp:"https://d3hbdtna0v5fxq.cloudfront.net/LG_FileList",
                        formalRemoteRoot:"win365",
                        bundleKey:"lg_public",
                        screenType:0
                    }
            
                    let horizontalConfig = {
                        testIp:"wss://api.dopagame.com",
                        testHttpIp:"https://api.dopagame.com",
                        formalIp:"wss://api.dopagaming.com",
                        formalHttpIp:"https://api.dopagaming.com",

                        bundleKey:"public",
                        screenType:1
                    }
            
                    let config = {};
                    config["18"] = config["19"] = config["23"] = config["24"] = config["29"] = config["43"] = config["46"] = config["57"] = verticalConfig;
                    let info = config[gameid] || horizontalConfig;
                    // if(info.screenType == 0){
                    //     view.setOrientation(macro.ORIENTATION_PORTRAIT)
                    // }
                    let retConfigIp = {
                        ip:info.formalIp,
                        httpip:info.formalHttpIp,
                        remoteip:info.formalRemoteIp,
                        remoteRoot:info.formalRemoteRoot
                    }
                    if(PublicDefine.MAIN_URL_IS_TEST){
                        retConfigIp.ip = info.testIp
                        retConfigIp.httpip = info.testHttpIp
                        retConfigIp.remoteip = info.testRemoteIp
                        retConfigIp.remoteRoot = info.testRemoteRoot
                    }
                    assetManager.getBundle("Hall").loadScene("Hall",function(erro:Error,lobby:SceneAsset){
                        let json = {
                            token:rgInfo.token,
                            platform:rgInfo.agent,
                            game_id:gameid,
                            lobbyScene:lobby,
                            ip:retConfigIp.ip,
                            httpIp:retConfigIp.httpip,
                            remoteIp:retConfigIp.remoteip,
                            remoteRoot:retConfigIp.remoteRoot,
                        }
                        if(mode == "true"){
                            json["demo"] = mode;
                        }

                        // let json = {
                        //     ip:"wss://api.dopagame.com",
                        //     httpIp:"https://api.dopagame.com",
                        //     token:info.data,
                        //     platform:"JJ001",
                        //     game_id:gameid,
                        //     lobbyScene:lobby,
                        //     demo:mode
                        // };
                        
                        log("json:",json);
                        let bundleKey = info.bundleKey;
                        assetManager.loadBundle(bundleKey,async function(erro:Error,bundle:AssetManager.Bundle){
                            if(!erro){
                                window["&&_StartJson"] = json;
                                bundle.loadScene(bundleKey,function(erro:Error,scene:SceneAsset){
                                    SceneManager.getInstance().hideWaitLayer()
                                    AudioPlay.getInstance().stopMusic()
                                    if(!erro){
                                        director.runScene(scene);
                                    }
                                });
                            }
                        });
                    });
                }else{
                    if(infot.msg)
                        ExternalFun.getToastLayer().showToast(2, infot.msg)
                }
                
            }else{
                ExternalFun.getToastLayer().showToast(1.5, "Get Token Error!")
                SceneManager.getInstance().hideWaitLayer()
            }
        })
        
    }

}
