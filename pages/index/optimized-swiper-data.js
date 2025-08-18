/*
	数据字段解释
	----------------------
	type：题目类型		1：选择题，2：判断题
	title：题目标题		
	answerSheet：答题选项, Array
	answerResult：答题结果
	answerDoubt：题目解析
	answer：答案
	favorite：是否收藏
	
	
*/
let dataList= function(){
	return [
		{
			"type":"1",
			"title":"uni-app 中，轮播图组件的名称是？",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"view"},
				{"value":'B',"name":"swiper"},
				{"value":'C',"name":"image"},
				{"value":'D',"name":"button"}
			],
			"answerDoubt":"轮播图组件的名称是 swiper，可参考文档：https://uniapp.dcloud.io/component/swiper.html"
		},
		{
			"type":"2",
			"title":"当前正在使用的 uni-app 项目模板的作者是 uView UI 河浪？",
			"answer":"A",
			"answerSheet":[
				{"value":'A',"name":"是"},
				{"value":'B',"name":"否"},
			],
			"answerDoubt":"作者是 uView UI 河浪，可查看作者uni-app主页：https://ext.dcloud.net.cn/publisher?id=110853"
		},
		{
			"type":"1",
			"title":"以下不属于web前端开发的知识点是？",
			"answer":"D",
			"answerSheet":[
				{"value":'A',"name":"ajax 异步请求"},
				{"value":'B',"name":"GET / POST请求"},
				{"value":'C',"name":"DIV + CSS"},
				{"value":'D',"name":"MySQL"}
			],
			"answerDoubt":"MySQL是一个关系型数据库管理系统，属于后端开发的知识点"
		},
		{
			"type":"1",
			"title":"中国共产党的根本宗旨是（）",
			"answer":"C",
			"answerSheet":[
				{"value":'A',"name":"人民的利益高于一切"},
				{"value":'B',"name":"毫不利己、专门利人"},
				{"value":'C',"name":"全心全意地为人民服务"},
				{"value":'D',"name":"党的利益高于一切"},
			],
			"answerDoubt":"AAA"
		},
		{
			"type":"1",
			"title":"党的领导主要是（）的领导",
			"answer":"",
			"answerSheet":[
				{"value":'A',"name":"政治、经济和文化"},
				{"value":'B',"name":"政治、思想和组织"},
				{"value":'C',"name":"政治、国防和外交"},
				{"value":'D',"name":"政治、经济和外交"},
			],
			"answerDoubt":"AAA"
		},
		{
			"type":"1",
			"title":"党员必须自觉遵守党的纪律,模范遵守()，严格保守党和国家的秘密,执行党的决定,服从组织分配,积极完成党的任务。",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"国家的法律"},
				{"value":'B',"name":"国家的法律法规"},
				{"value":'C',"name":"法律法规"},
				{"value":'D',"name":"党的路线方针政策"},
			],
			"answerDoubt":""
		},
		{
			"type":"1",
			"title":"党员如果没有正当理由,连续()不参加党的组织生活,或不交纳党费,或不做党所分配的工作,就被认定是自行脱党",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"三个月"},
				{"value":'B',"name":"九个月"},
				{"value":'C',"name":"六个月"},
				{"value":'D',"name":"一年"},
			],
			"answerDoubt":""
		},
		{
			"type":"1",
			"title":"党的全国代表大会每五年举行一次,由中央委员会召集。中央委员会认为有必要,或者有()以上的省一级组织提出要求,全国代表大会可以提前举行;如无非常情况，不得延期举行。",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"二分之一"},
				{"value":'B',"name":"三分之一"},
				{"value":'C',"name":"四分之一"},
				{"value":'D',"name":"三分之二"},
			],
			"answerDoubt":""
		},
		{
			"type":"1",
			"title":"党章规定,留党察看最长不超过（）年。",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"1"},
				{"value":'B',"name":"2"},
				{"value":'C',"name":"3"},
				{"value":'D',"name":"4"},
			],
			"answerDoubt":""
		},
		{
			"type":"1",
			"title":"新《党章》包括几章几条？",
			"answer":"B",
			"answerSheet":[
				{"value":'A',"name":"10章50条"},
				{"value":'B',"name":"11章53条"},
				{"value":'C',"name":"9章33条"},
				{"value":'D',"name":"12章39条"},
			],
			"answerDoubt":""
		},
		
	]
};

function getRandomQuestions(arr, n) {
    // 如果请求数量超过数组长度，返回打乱后的整个数组[5,6](@ref)
    if (n >= arr.length) {
        return shuffleArray([...arr]);
    }
    
    const result = [];
    const copiedArr = [...arr]; // 创建副本避免修改原数组
    
    for (let i = 0; i < n; i++) {
        const randomIndex = Math.floor(Math.random() * copiedArr.length);
        // 使用splice确保不重复抽取[5](@ref)
        result.push(copiedArr.splice(randomIndex, 1)[0]);
    }
    return result;
}

// Fisher-Yates 洗牌算法实现[6,7](@ref)
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 获取随机题目列表

const questionBank = dataList();

let getDataList = function(){
    // 每次随机抽取10道题（可调整数量）
    const randomQuestions = getRandomQuestions(questionBank, 10);
    
    return new Promise((done) => {
        done(randomQuestions);
    });
}

export default {
    getDataList
}