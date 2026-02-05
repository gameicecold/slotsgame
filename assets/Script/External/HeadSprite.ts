/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../MyByteArray";
import { ExternalFun } from "./ExternalFun";
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { tagMobileUserInfoHead } from "../Head/CMD_GameServer";
import { ReadyState } from "../Net/HttpMgr";
import { Component, Sprite, UITransform, _decorator, assetManager, size, v3, Node, Texture2D, log, SpriteFrame, sys, Rect, native } from "cc";
import { GlobalLanText } from "../Lan/GlobalLanText";

const { ccclass, property } = _decorator;

@ccclass("HeadSprite")
export class HeadSprite extends Component {
    @property(Sprite)
    m_spRender: Sprite = null;


    //public m_spRender = null;
    public m_downListener = null;
    public m_resizeListener = null;
    public m_httpUrlListener = null;

    public m_headSize = 96
    public m_useritem = null;
    public listener = null;
    public m_bEnable = false;
    //是否头像
    public m_bFrameEnable = false;
    //头像配置
    public m_tabFrameParam = null;
    // 是否请求
    public m_bSendRequest = false;

    private SYS_HEADSIZE = 105;
    private m_fScale = 1;


    constructor() {
        super();
    }

    onClientNotify(args) {
        var what = args.what
        var msg = args.msg

    }

    //校验数据
    static checkData(useritem) {
        var userItem = useritem
        if (null == userItem) {
            userItem.dwUserID = 0;
            userItem.dwCustomID = 0;
            userItem.wFaceID = 0;
        }
        userItem.dwUserID = useritem.dwUserID
        userItem.dwCustomID = useritem.dwCustomID
        userItem.wFaceID = useritem.wFaceID
        if (useritem.wFaceID > 199) {
            userItem.wFaceID = 0
        }
        userItem.cbMemberOrder = useritem.cbMemberOrder

        return useritem
    }

    //创建常规头像
    static createNormal(useritem: any, headSize: number): HeadSprite {
        if (null == useritem) {
        }
        var useritem = HeadSprite.checkData(useritem);
        let bundle = assetManager.getBundle('Hall');
        var headSprite = ExternalFun.getBundlePrefabNode1(bundle,"Client/head/HeadSpriteNormal");
        var sp = headSprite.getComponent(HeadSprite);

        sp.m_headSize = headSize
        var spRender = sp.initHeadSprite(useritem, false)
        if (null != spRender) {
            // sp.node.scale = sp.m_headSize / sp.SYS_HEADSIZE;
            return sp
        }
        return null;
    }

    //创建裁剪版头像
    //参数 useritem：用户数据  headSize：尺寸大小，clippingfile：裁剪模板图
    static createClipHead(useritem: any, headSize: number): HeadSprite {
        if (null == useritem) {
        }
        var useritem = HeadSprite.checkData(useritem)

        let bundle = assetManager.getBundle('Hall');
        var headSprite = ExternalFun.getBundlePrefabNode1(bundle,"Client/head/HeadSpriteClip");
        var sp = headSprite.getComponent(HeadSprite);

        sp.m_headSize = headSize;
        var spRender = sp.initHeadSprite(useritem, true);
        if (null != spRender) {
            // sp.node.scale = sp.m_headSize / sp.SYS_HEADSIZE;
            return sp
        }
        return null;
    }

    //
    initHeadSprite(useritem: any, isclipHead = true) {
        this.m_useritem = useritem;
        // var isThirdParty = useritem.bThirdPartyLogin;
        // var faceiID = useritem.wFaceID;
        var render = this.getHeadSprite(useritem, isclipHead);
        if (null != render) {
            return render;
        }

        return this.m_spRender;
    }

    //获取头像
    getHeadSprite(useritem: any, isclipHead: boolean) {
        // only system head pic
        // new
        let retFaceId = useritem.wFaceID;
        if(retFaceId < 0 || retFaceId > 20){
            retFaceId = 20;
        }

        var headName = `Avatar${retFaceId}`
        var filepath = GlobalLanText.getLoadDir() + "/headplist/im_head2";

        // 普通头像
        if(!isclipHead){
            filepath = GlobalLanText.getLoadDir() + "/headplist/gamehead"
            headName = `Avatar_h${retFaceId}`
        }
        
        var spRender = null
        if(GlobalLanText.getLoadRemoteSwitch()){
            let headplist_url = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/headplist/im_head2";
            if(!isclipHead){
                headplist_url = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/headplist/gamehead";
            }
            ExternalFun.getInstance().loadRemotePlist(headplist_url, this.m_spRender.node, headName);
        }else{
            spRender= this.haveCacheOrLocalFile(headName, filepath, false);
        }
        
        if (null != spRender) {
            return spRender;
        }
        return null;
        // var isThirdParty = useritem.bThirdPartyLogin;
        // //判断是不是第三方头像
        // if (isThirdParty && null != useritem.szThirdPartyUrl && useritem.szThirdPartyUrl.length > 0) {
        //     var re = new RegExp(/.:+/);
        //     //获取路径
        //     var filename = useritem.szThirdPartyUrl.gsub(useritem.szThirdPartyUrl, re, "") + ".png";
        //     if (useCustomIDSave) //本地头像名字
        //     {
        //         filename = useritem.dwUserID + "_custom_" + useritem.dwCustomID + ".ry";
        //     }
        //     //获取本地头像地址
        //     var framename = filename
        //     var path = native.fileUtils.getWritablePath() + "face/" + useritem.dwUserID;
        //     var filePath = path + filename;
        //     var sender = this.haveCacheOrLocalFile(filename, filePath, false);
        //     if (null != sender) {
        //         return sender;
        //     }
        //     else {
        //         //下载
        //         return null;
        //     }

        // }
        // else if (null != useritem.wFaceID) {
        //     var filepath = null;
        //     filepath = "gdHall/vhead/mdhv_" + useritem.wFaceID;
        //     var spRender = this.haveCacheOrLocalFile(framename, filepath, false);
        //     if (null != spRender) {
        //         return spRender;
        //     }
        // }
        // return null;
    }

    //根绝缓存或本地头像创建纹理
    haveCacheOrLocalFile(framename, filePath, bmpfile) {
        let bundle = assetManager.getBundle('Hall');
        let customframe = ExternalFun.getAtlasSpriteFrame(filePath, framename, bundle);

        // let customframe = ExternalFun.getSpriteCache("Hall_headFrame").getSpriteFrame(framename)

        if (null != customframe) {
            if (this.updateHeadByFrame(customframe)) {
                return this.m_spRender
            }
        }
        return null;
        // var frame = null;
        // resources.load(framename, SpriteFrame, function (err, spriteFrame) {
        //     frame = spriteFrame;
        // });
        // if (null != frame) {
        //     if (this.updateHeadByFrame(frame)) {
        //         return this.m_spRender;
        //     }
        // }
        // else {
        //     //判断是否有本地文件
        //     var path = filePath;
        //     if (sys.isNative && native.fileUtils.isDirectoryExist(path)) {
        //         var customframe = null;
        //         if (bmpfile) {

        //         }
        //         else {
        //             loader.load(path, function (err, texture) {
        //                 // Use texture to create sprite frame
        //                 var sprite = new SpriteFrame(texture);
        //                 customframe = sprite;
        //             });
        //         }
        //     }
        //     else {
        //         //读取本地头像
        //         // var url  = url.raw(filePath);
        //         // customframe = new SpriteFrame(url);
        //         // resources.load(filePath, SpriteFrame, function (err, spriteFrame) {
        //         //     if(err)
        //         //     {
        //         //         log(err.message);
        //         //     }
        //         //     customframe = spriteFrame;
        //         // });

        //         log("Avatar")
        //         let bundle = assetManager.getBundle('Hall');
        //         customframe = ExternalFun.getAtlasSpriteFrame(filePath, framename, bundle);
        //     }
        //     if (null != customframe) {
        //         if (this.updateHeadByFrame(customframe)) {
        //             return this.m_spRender
        //         }
        //     }

        // }
        // return null;

    }

    // 更新头像纹理
    updateHeadByFrame(frame): boolean {
        if (null == frame) {
            return false;
        }
        this.m_spRender.spriteFrame = frame;

        this.node.getComponent(UITransform).setContentSize(size(this.SYS_HEADSIZE, this.SYS_HEADSIZE))
        this.m_fScale = this.m_headSize / this.SYS_HEADSIZE
        this.node.setScale(v3(this.m_fScale,this.m_fScale,1))

        return true;
    }

    public static HEAD_SIZE = 115;
    static createClipBase64Head(node: Node, userItem: any, clip: boolean) {
        // if (null == userItem) {
        //     return;
        // }
        // if (node.getComponent(Sprite))
        //     node.getComponent(Sprite).spriteFrame = null;
        // node.removeAllChildren();
        // var userItem = HeadSprite.checkData(userItem);


        // let bundle = assetManager.getBundle('Hall');
        // var headNode: Node = ExternalFun.getBundlePrefabNode(bundle,clip ? "Client/head/HeadSpriteClip" : "Client/head/HeadSpriteNormal");
        // var spNode = headNode.getChildByName("Render");

        // let texture = new Texture2D();
        // if (userItem.dwUserID && HeadSprite.Texture2DArr["" + userItem.dwUserID]) {
        //     texture = HeadSprite.Texture2DArr["" + userItem.dwUserID];
        //     texture.width = texture.height = HeadSprite.HEAD_SIZE;
        //     spNode.getComponent(Sprite).spriteFrame = new SpriteFrame(texture);
        //     // spNode.getComponent(Sprite).sizeMode = Sprite.SizeMode.CUSTOM;
        //     headNode.scale = node.width / HeadSprite.HEAD_SIZE;
        //     node.addChild(headNode);
        // }
        // else {
        //     // if (sys.platform === sys.WECHAT_GAME) {
        //     //     loader.load({ url: userItem.szFaceUrl, type: 'png' }, function (err, texture) {
        //     //         // Use texture to create sprite frame
        //     //         if (err) {
        //     //             log(err, userItem.szFaceUrl);
        //     //             return;
        //     //         }
        //     //         texture.width = texture.height = HeadSprite.HEAD_SIZE;
        //     //         spNode.getComponent(Sprite).spriteFrame = new SpriteFrame(texture);
        //     //         //spNode.getComponent(Sprite).spriteFrame = new SpriteFrame(texture, new Rect(0, 0, texture.width, texture.height));
        //     //         spNode.getComponent(Sprite).sizeMode = Sprite.SizeMode.CUSTOM;
        //     //         headNode.scale = node.width / HeadSprite.HEAD_SIZE;
        //     //         node.addChild(headNode);
        //     //         var textureSave = texture;
        //     //         HeadSprite.Texture2DArr["" + userItem.dwUserID] = textureSave;
        //     //     });
        //     //     return;
        //     // }


        //     var url = userItem.szFaceUrl;
        //     loader.load({ url: userItem.szFaceUrl, type: 'png' }, function (err, texture) {
        //         // Use texture to create sprite frame
        //         log("loadszFaceUrl");
        //         if (err) {
        //             log(err, userItem.szFaceUrl);
        //             return;
        //         }
        //         texture.packable = false; // 关键在这句
        //         log("loadszFaceUrl2");
        //         texture.width = texture.height = HeadSprite.HEAD_SIZE;
        //         spNode.getComponent(Sprite).spriteFrame = new SpriteFrame(texture);
        //         spNode.getComponent(Sprite).sizeMode = Sprite.SizeMode.CUSTOM;
        //         if(node.isValid){
        //             headNode.scale = node.width / HeadSprite.HEAD_SIZE;
        //             node.addChild(headNode);
        //         }
                
        //         var textureSave = texture;
        //         HeadSprite.Texture2DArr["" + userItem.dwUserID] = textureSave;
        //     });
        // }
    }

    public static loadImage(url,callback){
        if(sys.isNative){
        //if(sys.os == sys.OS_ANDROID){
            this.loadLocalPNG(url,callback);
        }else{
            assetManager.resources.load(url,function (err,tex) {
                // var spriteFrame = new SpriteFrame(tex, new Rect(0, 0, tex.width, tex.height));
                if(callback){
                    callback(tex);
                }
            }.bind(this));
        }
    }
    
    public static  intValue(num)  
    {  
        var MAX_VALUE = 0x7fffffff;  
        var MIN_VALUE = -0x80000000;  
        if(num > MAX_VALUE || num < MIN_VALUE)  
        {  
            return num &= 0xFFFFFFFF;  
        }  
        return num;  
    }

    public static loadLocalPNG(url,callback){
        var dirpath =  native.fileUtils.getWritablePath() + 'headimg/';
        log("dirpath"+dirpath);
        var hash = 0;  
        if(url)  
        {  
            for (var i = 0; i < url.length; i++)  
            {  
                hash = hash * 31 + url.charCodeAt(i);  
                hash = this.intValue(hash);  
            }  
        }  
        var urlHash = hash;
        let filepath = dirpath + urlHash + '.png';
        log("filepath"+filepath);

        var loadEnd = function(){
            assetManager.resources.load(filepath,function(err,tex){
                log("loadEnd");
                log(tex);
                log(err);
                if(!err){
                    // var spriteFrame = new SpriteFrame(tex, new Rect(0, 0, tex.width, tex.height));                    
                    //this._spriteFrame = spriteFrame;
                    //this.setupSpriteFrame();
                    if(callback)
                    callback(tex);
                }
                
            }.bind(this));
        }.bind(this);

        if( native.fileUtils.isFileExist(filepath) ){
            loadEnd();
            return;
        }

        let saveFile = function(data){
            if( data ){
                if( !native.fileUtils.isDirectoryExist(dirpath) ){
                    native.fileUtils.createDirectory(dirpath);
                }
                if( native.fileUtils.writeDataToFile(  new Uint8Array(data) , filepath) ){
                    log('Remote write file succeed.');
                    loadEnd();
                }else{
                    log('Remote write file failed1.');
                }
            }else{
                log('Remote download file failed2.');
            }
        };

        let xhr = new XMLHttpRequest();
        xhr.responseType = 'arraybuffer';

        xhr.onreadystatechange = function () {
            log("xhr.readyState  " +xhr.readyState);
            log("xhr.status  " +xhr.status);
            if (xhr.readyState == ReadyState.Loaded ) {
                if(xhr.status === 200){
                    saveFile(xhr.response);
                }else{
                    saveFile(null);
                }
            }
        }.bind(this);
        xhr.open("GET", url, true);
        xhr.send();
    }

    static getBase64Head(spNode,url,back){
        // var request = loader.getXMLHttpRequest();
        // request.open("GET", url, true);
        
        // request.onreadystatechange = function () {
        //     if (request.readyState == 4 && (request.status >= 200 && request.status < 300)) {
        //         var response = JSON.parse(request.responseText);
        //         // response.data.Image = response.data.Image.replace(/[\r\n]/g, "");
        //         let strImg = "data:image/jpeg;base64," + response.data.Image;
        //         let texture = new Texture2D();
        //         let img = new Image();
        //         img.src = strImg;
        //         texture.initWithElement(img);
        //         texture.width = texture.height = HeadSprite.HEAD_SIZE;
        //         var textureSave = texture;
        //         //HeadSprite.Texture2DArr["" + userItem.dwUserID] = textureSave;
        //         spNode.getComponent(Sprite).spriteFrame = new SpriteFrame(texture);
        //         spNode.getComponent(Sprite).sizeMode = Sprite.SizeMode.CUSTOM;
        //         if(back)
        //         back(texture);
        //         //headNode.scale = node.width / HeadSprite.HEAD_SIZE;
        //         //node.addChild(headNode);
        //     }
        // }
        // request.send();
    }

    // node 父节点
    // userItem  玩家用户信息
    // clip  是否是圆形图标
    static showHeadImg(node: Node, userItem: any, clip: boolean = true): void {
        // userItem = new tagMobileUserInfoHead();
        // log("showHeadImg width", node.width);
        node.removeAllChildren();
        // if (userItem.wFaceID == 0 && userItem.szFaceUrl && userItem.szFaceUrl != "") {
        //     HeadSprite.createClipBase64Head(node, userItem, clip);
        // }
        // else {
        //     var spHead = null;
        //     if (clip) {
        //         // log("圆头像")
        //         spHead = HeadSprite.createClipHead(userItem, node.width);
        //     }
        //     else {
        //         // log("方头像")
        //         spHead = HeadSprite.createNormal(userItem, node.width);
        //     }
        //     node.addChild(spHead.node);
        // }

        // only system head pic
        let hwdth = node.getComponent(UITransform).width
        var spHead = null;
        if (clip) {
            // log("圆头像")
            spHead = HeadSprite.createClipHead(userItem, hwdth);
        }
        else {
            // log("方头像")
            spHead = HeadSprite.createNormal(userItem, hwdth);
        }
        node.addChild(spHead.node);
    }

    static showDefaultHeadImg(node: Node, clip: boolean = true){
        node.removeAllChildren();
        var spHead = null;
        let hwdth = node.getComponent(UITransform).width
        let userItem = {
            dwUserID:0,dwCustomID:0,wFaceID:20
        }
        if (clip) {
            // log("圆头像")
            spHead = HeadSprite.createClipHead(userItem, hwdth);
        }
        else {
            // log("方头像")
            spHead = HeadSprite.createNormal(userItem, hwdth);
        }
        node.addChild(spHead.node);
    }

    public static Texture2DArr: Object = {};
}
