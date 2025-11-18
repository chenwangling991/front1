import VueRouter from 'vue-router'

//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import quyuList from '../pages/quyu/list'
import quyuDetail from '../pages/quyu/detail'
import quyuAdd from '../pages/quyu/add'
import gongxiangdancheList from '../pages/gongxiangdanche/list'
import gongxiangdancheDetail from '../pages/gongxiangdanche/detail'
import gongxiangdancheAdd from '../pages/gongxiangdanche/add'
import danchezulinList from '../pages/danchezulin/list'
import danchezulinDetail from '../pages/danchezulin/detail'
import danchezulinAdd from '../pages/danchezulin/add'
import zulinguihaiList from '../pages/zulinguihai/list'
import zulinguihaiDetail from '../pages/zulinguihai/detail'
import zulinguihaiAdd from '../pages/zulinguihai/add'
import baoxiuxinxiList from '../pages/baoxiuxinxi/list'
import baoxiuxinxiDetail from '../pages/baoxiuxinxi/detail'
import baoxiuxinxiAdd from '../pages/baoxiuxinxi/add'
import jianxiuxinxiList from '../pages/jianxiuxinxi/list'
import jianxiuxinxiDetail from '../pages/jianxiuxinxi/detail'
import jianxiuxinxiAdd from '../pages/jianxiuxinxi/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'quyu',
					component: quyuList
				},
				{
					path: 'quyuDetail',
					component: quyuDetail
				},
				{
					path: 'quyuAdd',
					component: quyuAdd
				},
				{
					path: 'gongxiangdanche',
					component: gongxiangdancheList
				},
				{
					path: 'gongxiangdancheDetail',
					component: gongxiangdancheDetail
				},
				{
					path: 'gongxiangdancheAdd',
					component: gongxiangdancheAdd
				},
				{
					path: 'danchezulin',
					component: danchezulinList
				},
				{
					path: 'danchezulinDetail',
					component: danchezulinDetail
				},
				{
					path: 'danchezulinAdd',
					component: danchezulinAdd
				},
				{
					path: 'zulinguihai',
					component: zulinguihaiList
				},
				{
					path: 'zulinguihaiDetail',
					component: zulinguihaiDetail
				},
				{
					path: 'zulinguihaiAdd',
					component: zulinguihaiAdd
				},
				{
					path: 'baoxiuxinxi',
					component: baoxiuxinxiList
				},
				{
					path: 'baoxiuxinxiDetail',
					component: baoxiuxinxiDetail
				},
				{
					path: 'baoxiuxinxiAdd',
					component: baoxiuxinxiAdd
				},
				{
					path: 'jianxiuxinxi',
					component: jianxiuxinxiList
				},
				{
					path: 'jianxiuxinxiDetail',
					component: jianxiuxinxiDetail
				},
				{
					path: 'jianxiuxinxiAdd',
					component: jianxiuxinxiAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
