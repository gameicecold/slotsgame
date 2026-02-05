/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, Prefab, ScrollView, Sprite, _decorator, assetManager, v3, Node, instantiate } from "cc";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
const {ccclass, property} = _decorator;


// 更换头像界面（MoLZyer.prefab）
@ccclass("FmfHeadLayer")
export class FmfHeadLayer extends Component {

   
   @property(Node)
   nodeContent: Node = null;

   @property(ScrollView)
   headScroll:ScrollView = null;
   @property(Button)
   bmodiExi: Button = null;
   @property(Button)
   onBclose: Button = null;

   @property(Sprite)
   rfilesel: Sprite = null;

   @property(Prefab)
   faceCell: Prefab = null;

   // 当前选中的头像id
   private m_nSelectFace:number = 0;
   // 头像数量
   private _headNum:number = 20; 

   onLoad(){
      if(GlobalLanText.getLoadRemoteSwitch()){
         this.initRemote()
      }
   }
   start () 
   {
      this.bmodiExi.node.on(Node.EventType.TOUCH_END, this.onSureChange, this);
      this.onBclose.node.on(Node.EventType.TOUCH_END, this.onClose, this);
      ExternalFun.getEventCenter().on("UPDATE_HEAD", this.onClose, this); // 更新头像

      //初始化头像选择
      this.initFaceSelectNode();
   }

   onDisable(): void {
      ExternalFun.getEventCenter().targetOff(this);
   }
   initRemote(){  
      ExternalFun.delayDisplayWindow(this.node,"FmfHeadLayer")
      let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
      let url_userinfo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/userinfo/"
      //背景
      let url_0 = url_commonnew + "common_bg_2.png" 
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.nodeContent.getChildByName("bg").getComponent(Sprite))
      //
      let url_1 = url_userinfo + "change_head_title.png" 
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.nodeContent.getChildByName("change_head_title").getComponent(Sprite))
   }
   // 提交头像修改按钮
   onSureChange()
   {
      AudioPlay.getInstance().playWindowSound(1);
      //发送更新
      if (GlobalUserItem.wFaceID != this.m_nSelectFace) 
      {
         HttpMgr.getInstance().sendChangeHead(this.m_nSelectFace);
      }
   }

   // 关闭按钮
   onClose()
   {
      AudioPlay.getInstance().playWindowSound(0);
      this.node.removeFromParent();
   }
   private headplist_url = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/headplist/im_head2";
   //头像显示界面
   initFaceSelectNode()
   {
      // 显示头像
      let bundle = assetManager.getBundle('Hall');

      this.headScroll.content.removeAllChildren();
      for (var i = 0; i < this._headNum; i++) 
      {
         var cell = instantiate(this.faceCell);
         this.headScroll.content.addChild(cell);
         
         //设置头像
         var spFace = cell.getChildByName("node_face").getChildByName("sp_face").getComponent(Sprite)

         let headName = `Avatar${i}`
         if(GlobalLanText.getLoadRemoteSwitch()){
            ExternalFun.getInstance().loadRemotePlist(this.headplist_url, spFace.node, headName);
         }else{
            let filepath = GlobalLanText.getLoadDir() + "/headplist/im_head2";
            let  ustomframe = ExternalFun.getAtlasSpriteFrame(filepath, headName, bundle);
            spFace.spriteFrame = ustomframe;
            // spFace.spriteFrame = ExternalFun.getSpriteCache("Hall_headFrame").getSpriteFrame(headName)
         }
       
         //绑定触摸事件
         cell.name = i + "";
         cell.on(Node.EventType.TOUCH_END, this.faceTouchCallback, this)
      }

      //我当前的头像
      let retFaceId = GlobalUserItem.wFaceID;
      if(retFaceId < 0 || retFaceId > 20){
         retFaceId = 20;
      }

     let curCell = this.headScroll.content.children[retFaceId];
      this.m_nSelectFace = retFaceId;
      // 设置光圈显示
      this.rfilesel.node.active = true;
      this.rfilesel.node.setParent(curCell)
      this.rfilesel.node.setPosition(v3(0, 0,0));
   }

   // 头像触摸 实现
   faceTouchCallback(event){
      AudioPlay.getInstance().playWindowSound(1);
      var cell = event.target;
      // 设置该头像选中
      var id = Number(cell.name);
      this.m_nSelectFace = id;
      this.rfilesel.node.setParent(cell)
      this.rfilesel.node.setPosition(v3(0, 0, 0));
   }
}
