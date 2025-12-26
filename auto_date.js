// 方法1：更精确地查找输入框
function findTargetInput() {
    // 尝试不同的选择器
    selectors = [
        'input[placeholder="请选择截止日期..."]',
        'input[placeholder*="截止日期"]',
        'input[placeholder*="截止"]',
        'input[placeholder*="日期"]',
        'input'
    ];

    for (i = 0; i < selectors.length; i++) {
        inputs = document.querySelectorAll(selectors[i]);
        console.log('选择器 "' + selectors[i] + '" 找到 ' + inputs.length + ' 个元素');

        for (j = 0; j < inputs.length; j++) {
            input = inputs[j];

            // 检查placeholder是否匹配
            if (input.placeholder && input.placeholder.includes('截止日期')) {
                console.log('✅ 找到目标输入框');
                console.log('placeholder:', input.placeholder);
                console.log('id:', input.id);
                console.log('name:', input.name);
                console.log('className:', input.className);
                return input;
            }

            // 检查附近文本是否相关
            parentText = input.parentElement ? input.parentElement.textContent : '';
            if (parentText.includes('截止日期')) {
                console.log('✅ 通过父元素文本找到输入框');
                return input;
            }
        }
    }

    // 如果以上都没找到，尝试通过表单结构查找
    forms = document.querySelectorAll('form, .form, .ant-form, .el-form');
    for (k = 0; k < forms.length; k++) {
        formInputs = forms[k].querySelectorAll('input');
        for (l = 0; l < formInputs.length; l++) {
            input = formInputs[l];

            // 查找输入框前面的label
            prevElement = input.previousElementSibling;
            if (prevElement && prevElement.textContent.includes('截止日期')) {
                console.log('✅ 通过label找到输入框');
                return input;
            }

            // 查找输入框的label（通过for属性）
            if (input.id) {
                label = document.querySelector('label[for="' + input.id + '"]');
                if (label && label.textContent.includes('截止日期')) {
                    console.log('✅ 通过label[for]找到输入框');
                    return input;
                }
            }
        }
    }

    console.log('❌ 未找到目标输入框');
    return null;
}

// 执行查找
input = findTargetInput();

if (input) {
    console.log('开始设置日期...');

    // 验证确实是正确的输入框
    console.log('输入框信息:');
    console.log('- placeholder:', input.placeholder);
    console.log('- value:', input.value);
    console.log('- type:', input.type);
    console.log('- 周围文本:', input.parentElement ? input.parentElement.textContent.substring(0, 100) : '');

    // 点击输入框
    input.click();
    input.focus();

    // 等待并处理日期选择
    setTimeout(function() {
        // 计算7天后的日期
        futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 7);
        targetDay = futureDate.getDate();

        console.log('目标日期: 7天后 = ' + targetDay + '日');

        // 查找日期选择器（可能有多个，选择最后显示的那个）
        pickers = document.querySelectorAll('.date-pick__panel');
        if (pickers.length > 0) {
            // 选择最后一个（最可能是新打开的）
            currentPicker = pickers[pickers.length - 1];

            // 查找所有日期链接
            dateLinks = currentPicker.querySelectorAll('.date-pick__date a');
            console.log('找到 ' + dateLinks.length + ' 个日期选项');

            // 查找并点击目标日期
            dateFound = false;
            for (m = 0; m < dateLinks.length; m++) {
                link = dateLinks[m];
                linkDay = parseInt(link.textContent.trim());

                if (linkDay === targetDay) {
                    // 检查是否可用
                    parentClass = link.parentElement.className;
                    if (!parentClass.includes('disabled') && !parentClass.includes('not-in-range')) {
                        console.log('✅ 找到并点击日期: ' + linkDay);
                        link.click();
                        dateFound = true;
                        break;
                    }
                }
            }

            if (dateFound) {
                // 点击确定按钮
                setTimeout(function() {
                    confirmBtn = currentPicker.querySelector('.btn-primary') ||
                                document.querySelector('.date-pick__footer .btn-primary');

                    if (confirmBtn) {
                        console.log('点击确定按钮');
                        confirmBtn.click();

                        // 验证结果
                        setTimeout(function() {
                            console.log('✅ 最终设置的日期值: ' + input.value);
                            console.log('✅ 期待格式: yyyy-MM-dd 23:00:00');
                        }, 500);
                    }
                }, 300);
            } else {
                console.log('❌ 日期未找到，可能需要切换月份');
                // 可以在这里添加切换月份的逻辑
            }
        } else {
            console.log('❌ 未找到日期选择器');
        }
    }, 800);

} else {
    // 如果找不到，列出所有输入框供选择
    console.log('所有输入框列表:');
    allInputs = document.querySelectorAll('input');
    for (n = 0; n < allInputs.length; n++) {
        inp = allInputs[n];
        console.log('[' + n + '] placeholder="' + inp.placeholder +
                   '", value="' + inp.value +
                   '", id="' + inp.id +
                   '", name="' + inp.name + '"');
    }

    // 让用户手动选择
    console.log('请从上面列表中选择正确的索引号，然后运行:');
    console.log('input = document.querySelectorAll("input")[索引号];');
}
