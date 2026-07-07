$task = Get-Content agent-task.txt -Raw
claude --permission-mode bypassPermissions -p $task
