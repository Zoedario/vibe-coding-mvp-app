import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import GroupCard from './GroupCard';
import { Plus, Search, Users, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Group {
  id: string;
  name: string;
  members: { id: string; name: string; avatar?: string }[];
  recentActivity: string;
  timeAgo: string;
  balance: number;
}

export default function GroupsScreen() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [isJoinGroupOpen, setIsJoinGroupOpen] = useState(false);
  const [joinCode, setJoinCode] = useState('');

  // todo: remove mock functionality - replace with real group data
  const [groups, setGroups] = useState<Group[]>([
    {
      id: '1',
      name: 'Apartment 202',
      members: [
        { id: '1', name: 'John Doe' },
        { id: '2', name: 'Jane Smith' },
        { id: '3', name: 'Mike Wilson' }
      ],
      recentActivity: 'John added grocery bill',
      timeAgo: '2 hours ago',
      balance: -15.50
    },
    {
      id: '2',
      name: 'Italy Trip 2024',
      members: [
        { id: '1', name: 'John Doe' },
        { id: '4', name: 'Sarah Johnson' },
        { id: '5', name: 'Alex Brown' },
        { id: '6', name: 'Emma Davis' }
      ],
      recentActivity: 'Sarah paid for dinner',
      timeAgo: '1 day ago',
      balance: 42.30
    },
    {
      id: '3',
      name: 'Weekend Getaway',
      members: [
        { id: '1', name: 'John Doe' },
        { id: '2', name: 'Jane Smith' }
      ],
      recentActivity: 'Jane settled with John',
      timeAgo: '3 days ago',
      balance: 0
    }
  ]);

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    console.log('Create group triggered:', newGroupName);
    
    // todo: remove mock functionality - replace with real group creation
    const newGroup: Group = {
      id: Date.now().toString(),
      name: newGroupName,
      members: [{ id: '1', name: 'John Doe' }], // Current user
      recentActivity: 'Group created',
      timeAgo: 'Just now',
      balance: 0
    };
    
    setGroups(prev => [newGroup, ...prev]);
    setNewGroupName('');
    setIsCreateGroupOpen(false);
    
    toast({
      title: "Group created!",
      description: `"${newGroupName}" has been created successfully.`,
    });
  };

  const handleJoinGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) return;

    console.log('Join group triggered:', joinCode);
    
    // todo: remove mock functionality - replace with real group joining
    toast({
      title: "Joined group!",
      description: `You've successfully joined the group.`,
    });
    
    setJoinCode('');
    setIsJoinGroupOpen(false);
  };

  const generateInviteCode = (groupId: string) => {
    // todo: remove mock functionality - replace with real invite code generation
    const mockCode = `SE${groupId.toUpperCase()}`;
    navigator.clipboard.writeText(mockCode);
    toast({
      title: "Invite code copied!",
      description: "Share this code with friends to invite them.",
    });
  };

  const handleGroupClick = (groupId: string) => {
    console.log('Navigate to group details:', groupId);
    // todo: implement navigation to group details screen
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold text-foreground">Groups</h1>
          <div className="flex space-x-2">
            <Dialog open={isJoinGroupOpen} onOpenChange={setIsJoinGroupOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" data-testid="button-join-group">
                  <Users className="w-4 h-4 mr-1" />
                  Join
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Join a Group</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleJoinGroup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="joinCode">Enter group code</Label>
                    <Input
                      id="joinCode"
                      placeholder="SE123ABC"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      required
                      data-testid="input-join-code"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button type="button" variant="outline" className="flex-1" onClick={() => setIsJoinGroupOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" data-testid="button-join-submit">
                      Join Group
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={isCreateGroupOpen} onOpenChange={setIsCreateGroupOpen}>
              <DialogTrigger asChild>
                <Button size="sm" data-testid="button-create-group">
                  <Plus className="w-4 h-4 mr-1" />
                  New Group
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Group</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateGroup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="groupName">Group name</Label>
                    <Input
                      id="groupName"
                      placeholder="e.g., Apartment 202, Italy Trip..."
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      required
                      data-testid="input-group-name"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button type="button" variant="outline" className="flex-1" onClick={() => setIsCreateGroupOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" data-testid="button-create-submit">
                      Create Group
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-groups"
          />
        </div>
      </div>

      {/* Groups List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {filteredGroups.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="space-y-4">
              <Users className="h-12 w-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-medium text-foreground">
                  {searchQuery ? 'No groups found' : 'No groups yet'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {searchQuery 
                    ? 'Try a different search term' 
                    : 'Create your first group to start splitting expenses'
                  }
                </p>
              </div>
              {!searchQuery && (
                <Button onClick={() => setIsCreateGroupOpen(true)} data-testid="button-create-first-group">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Group
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            {filteredGroups.map((group) => (
              <GroupCard
                key={group.id}
                {...group}
                onClick={handleGroupClick}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}