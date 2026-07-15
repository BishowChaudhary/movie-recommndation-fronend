# Components Guide - Complete Reference

## 🎨 Components Overview

This guide documents all **50+ UI primitives** from Radix UI and **7 feature components** specific to Nepali Cinema. Each component is organized by category with props, usage examples, and best practices.

---

## 📚 Table of Contents

1. **UI Primitives** (50+ components)
   - Form Components
   - Display Components
   - Modal & Overlay Components
   - Navigation Components
   - Menu & Dropdown Components
   - Feedback Components
   - Layout Components

2. **Feature Components** (7 components)
   - Movie Components
   - Hall Components
   - Layout Components

---

## ✨ UI PRIMITIVES (Radix UI)

All UI primitives are imported from `@/components/ui/`. These are low-level building blocks designed to be composed into feature components.

### 🔤 Form Components

#### `Button` — Basic Button

**Props**:
```typescript
interface ButtonProps {
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  disabled?: boolean;
  asChild?: boolean;
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Button } from "@/components/ui/button";

<Button>Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Delete</Button>
<Button size="sm">Small</Button>
<Button disabled>Disabled</Button>
<Button size="icon">🔍</Button>
```

**Usage**: Primary action buttons, form submissions, CTAs

---

#### `Input` — Text Input Field

**Props**:
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // Standard HTML input attributes: value, onChange, placeholder, disabled, etc.
}
```

**Examples**:
```typescript
import { Input } from "@/components/ui/input";

<Input placeholder="Enter text..." />
<Input type="email" placeholder="your@email.com" />
<Input type="password" placeholder="Password" />
<Input disabled />
```

**Usage**: Text entry, email, password fields in forms

---

#### `Textarea` — Multi-line Text Input

**Props**:
```typescript
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  // Standard HTML textarea attributes
}
```

**Examples**:
```typescript
import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="Enter a long comment..." rows={4} />
<Textarea disabled value="Read-only text" />
```

**Usage**: Reviews, comments, lengthy text input

---

#### `Label` — Form Label

**Props**:
```typescript
interface LabelProps {
  htmlFor?: string;
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Label } from "@/components/ui/label";

<Label htmlFor="email">Email Address</Label>
<input id="email" type="email" />
```

**Usage**: Associate labels with form inputs

---

#### `Checkbox` — Checkbox Input

**Props**:
```typescript
interface CheckboxProps {
  checked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  disabled?: boolean;
}
```

**Examples**:
```typescript
import { Checkbox } from "@/components/ui/checkbox";

const [checked, setChecked] = useState(false);
<Checkbox checked={checked} onCheckedChange={setChecked} />
```

**Usage**: Toggle options, accept terms, filters

---

#### `RadioGroup` — Radio Button Group

**Props**:
```typescript
interface RadioGroupProps {
  value?: string;
  onValueChange?: (value: string) => void;
}
```

**Examples**:
```typescript
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

<RadioGroup value={selected} onValueChange={setSelected}>
  <RadioGroupItem value="option1" id="opt1" />
  <Label htmlFor="opt1">Option 1</Label>
  
  <RadioGroupItem value="option2" id="opt2" />
  <Label htmlFor="opt2">Option 2</Label>
</RadioGroup>
```

**Usage**: Single selection from multiple options

---

#### `Select` — Dropdown Select

**Props**:
```typescript
interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
}
```

**Examples**:
```typescript
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

<Select value={genre} onValueChange={setGenre}>
  <SelectTrigger>
    <SelectValue placeholder="Select genre..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="drama">Drama</SelectItem>
    <SelectItem value="action">Action</SelectItem>
    <SelectItem value="comedy">Comedy</SelectItem>
  </SelectContent>
</Select>
```

**Usage**: Choosing from predefined options

---

#### `Switch` — Toggle Switch

**Props**:
```typescript
interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}
```

**Examples**:
```typescript
import { Switch } from "@/components/ui/switch";

const [darkMode, setDarkMode] = useState(false);
<Switch checked={darkMode} onCheckedChange={setDarkMode} />
```

**Usage**: Toggle features, dark/light mode, notifications

---

#### `Slider` — Range Slider

**Props**:
```typescript
interface SliderProps {
  value?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
}
```

**Examples**:
```typescript
import { Slider } from "@/components/ui/slider";

const [value, setValue] = useState([5]);
<Slider value={value} onValueChange={setValue} min={0} max={10} />
```

**Usage**: Rating selection, value adjustment, range selection

---

#### `Form` — Form Wrapper (React Hook Form)

**Props**: Works with `react-hook-form` API

**Examples**:
```typescript
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";

const form = useForm();
<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    {/* Form fields */}
  </form>
</Form>
```

**Usage**: Complex forms with validation

---

#### `InputOTP` — One-Time Password Input

**Props**:
```typescript
interface InputOTPProps {
  maxLength?: number;
  value?: string;
  onChange?: (value: string) => void;
}
```

**Examples**:
```typescript
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const [otp, setOtp] = useState("");
<InputOTP value={otp} onChange={setOtp} maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    {/* ... */}
  </InputOTPGroup>
</InputOTP>
```

**Usage**: Two-factor authentication, verification codes

---

#### `InputGroup` — Input with Icon/Button

**Props**: Wrapper component combining Input with icons/buttons

**Examples**:
```typescript
import { InputGroup } from "@/components/ui/input-group";
import { Search } from "lucide-react";

<InputGroup>
  <Search className="absolute left-3" />
  <Input placeholder="Search movies..." className="pl-10" />
</InputGroup>
```

**Usage**: Search fields, email validation

---

### 📦 Display Components

#### `Card` — Container Card

**Props**:
```typescript
interface CardProps {
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Movie Title</CardTitle>
    <CardDescription>2024</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
</Card>
```

**Usage**: Containers for grouped content, movie cards, hall cards

---

#### `Badge` — Small Label

**Props**:
```typescript
interface BadgeProps {
  variant?: "default" | "secondary" | "outline" | "destructive";
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Badge } from "@/components/ui/badge";

<Badge>Drama</Badge>
<Badge variant="outline">2024</Badge>
<Badge variant="secondary">Top Rated</Badge>
```

**Usage**: Genre tags, status labels, categories

---

#### `Avatar` — User Avatar

**Props**:
```typescript
interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
}
```

**Examples**:
```typescript
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Avatar>
  <AvatarImage src="https://..." alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

**Usage**: User profiles, actor images

---

#### `Alert` — Alert Message

**Props**:
```typescript
interface AlertProps {
  variant?: "default" | "destructive";
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert>
  <AlertTitle>Note</AlertTitle>
  <AlertDescription>This is an informational message.</AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

**Usage**: Warnings, errors, informational messages

---

#### `Skeleton` — Loading Placeholder

**Props**:
```typescript
interface SkeletonProps {
  className?: string;
}
```

**Examples**:
```typescript
import { Skeleton } from "@/components/ui/skeleton";

{isLoading ? (
  <Skeleton className="h-12 w-12 rounded-full" />
) : (
  <MovieCard movie={movie} />
)}
```

**Usage**: Loading states, placeholders

---

#### `Progress` — Progress Bar

**Props**:
```typescript
interface ProgressProps {
  value?: number;  // 0-100
}
```

**Examples**:
```typescript
import { Progress } from "@/components/ui/progress";

<Progress value={65} />
```

**Usage**: Upload progress, completion indicators

---

#### `Spinner` — Loading Spinner

**Props**: No standard props

**Examples**:
```typescript
import { Spinner } from "@/components/ui/spinner";

{isLoading && <Spinner />}
```

**Usage**: Loading indicators

---

#### `Empty` — Empty State Display

**Props**:
```typescript
interface EmptyProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}
```

**Examples**:
```typescript
import { Empty } from "@/components/ui/empty";

{movies.length === 0 && (
  <Empty
    icon={<FileIcon />}
    title="No movies found"
    description="Try different filters"
  />
)}
```

**Usage**: Empty states, no results

---

#### `Separator` — Divider Line

**Props**:
```typescript
interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
}
```

**Examples**:
```typescript
import { Separator } from "@/components/ui/separator";

<div>Item 1</div>
<Separator />
<div>Item 2</div>
```

**Usage**: Dividing sections

---

#### `AspectRatio` — Maintain Aspect Ratio

**Props**:
```typescript
interface AspectRatioProps {
  ratio?: number;  // width/height
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { AspectRatio } from "@/components/ui/aspect-ratio";

<AspectRatio ratio={2/3}>
  <img src="poster.png" className="w-full h-full object-cover" />
</AspectRatio>
```

**Usage**: Movie posters (2:3 ratio), backdrops (16:9)

---

### 🎯 Modal & Overlay Components

#### `Dialog` — Modal Dialog

**Props**:
```typescript
interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
```

**Examples**:
```typescript
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Action</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

**Usage**: Confirmations, forms, detailed views

---

#### `AlertDialog` — Confirmation Dialog

**Props**: Similar to Dialog

**Examples**:
```typescript
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

<AlertDialog>
  <AlertDialogTrigger>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
    <AlertDialogCancel>Cancel</AlertDialogCancel>
    <AlertDialogAction>Delete</AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>
```

**Usage**: Destructive action confirmations

---

#### `Sheet` — Slide-out Panel

**Props**: Similar to Dialog

**Examples**:
```typescript
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

<Sheet>
  <SheetTrigger>Open Menu</SheetTrigger>
  <SheetContent side="left">
    {/* Menu content */}
  </SheetContent>
</Sheet>
```

**Usage**: Mobile navigation, side panels

---

#### `Drawer` — Bottom Drawer

**Props**: Similar to Dialog

**Examples**:
```typescript
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";

<Drawer>
  <DrawerTrigger>Open Drawer</DrawerTrigger>
  <DrawerContent>
    {/* Content */}
  </DrawerContent>
</Drawer>
```

**Usage**: Mobile filters, bottom sheets

---

#### `Popover` — Floating Popover

**Props**:
```typescript
interface PopoverProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
```

**Examples**:
```typescript
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger>More Info</PopoverTrigger>
  <PopoverContent>
    {/* Popover content */}
  </PopoverContent>
</Popover>
```

**Usage**: Additional information, menus

---

#### `HoverCard` — Hover Tooltip

**Props**: Popover that opens on hover

**Examples**:
```typescript
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

<HoverCard>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent>Tooltip content</HoverCardContent>
</HoverCard>
```

**Usage**: Preview information, hover details

---

#### `Tooltip` — Tooltip on Hover

**Props**:
```typescript
interface TooltipProps {
  children?: React.ReactNode;
  content?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

<Tooltip>
  <TooltipTrigger>❓</TooltipTrigger>
  <TooltipContent>Help text</TooltipContent>
</Tooltip>
```

**Usage**: Help icons, short tips

---

### 🧭 Navigation Components

#### `Tabs` — Tab Panel

**Props**:
```typescript
interface TabsProps {
  value?: string;
  onValueChange?: (value: string) => void;
}
```

**Examples**:
```typescript
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs value={tab} onValueChange={setTab}>
  <TabsList>
    <TabsTrigger value="all">All</TabsTrigger>
    <TabsTrigger value="recent">Recent</TabsTrigger>
  </TabsList>
  <TabsContent value="all">{/* All movies */}</TabsContent>
  <TabsContent value="recent">{/* Recent movies */}</TabsContent>
</Tabs>
```

**Usage**: Movie categories, filtering options

---

#### `Breadcrumb` — Navigation Path

**Props**: Component structure

**Examples**:
```typescript
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

<Breadcrumb>
  <BreadcrumbItem>
    <BreadcrumbLink href="/">Home</BreadcrumbLink>
  </BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem>
    <BreadcrumbLink href="/browse">Browse</BreadcrumbLink>
  </BreadcrumbItem>
</Breadcrumb>
```

**Usage**: Navigation hierarchy

---

#### `Pagination` — Page Navigation

**Props**:
```typescript
interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}
```

**Examples**:
```typescript
import { Pagination, PaginationButton } from "@/components/ui/pagination";

<Pagination>
  <PaginationButton onClick={() => setPage(page - 1)}>Prev</PaginationButton>
  <span>Page {page}</span>
  <PaginationButton onClick={() => setPage(page + 1)}>Next</PaginationButton>
</Pagination>
```

**Usage**: Multi-page movie lists

---

#### `NavigationMenu` — Multi-level Menu

**Props**: Component structure

**Examples**:
```typescript
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Browse</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink>By Mood</NavigationMenuLink>
        <NavigationMenuLink>By Decade</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

**Usage**: Main navigation menu

---

### 🎫 Menu & Dropdown Components

#### `DropdownMenu` — Dropdown Menu

**Props**: Component structure

**Examples**:
```typescript
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**Usage**: User menus, action menus

---

#### `ContextMenu` — Right-click Menu

**Props**: Component structure

**Examples**:
```typescript
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";

<ContextMenu>
  <ContextMenuTrigger>Right click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy</ContextMenuItem>
    <ContextMenuItem>Paste</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

**Usage**: Right-click actions

---

#### `Menubar` — Top Menubar

**Props**: Component structure

**Examples**:
```typescript
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar";

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Save</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

**Usage**: Application menu bar

---

#### `Command` — Command Palette

**Props**:
```typescript
interface CommandProps {
  value?: string;
  onValueChange?: (value: string) => void;
}
```

**Examples**:
```typescript
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandItem>Drama</CommandItem>
    <CommandItem>Action</CommandItem>
  </CommandList>
</Command>
```

**Usage**: Search, quick navigation

---

### 💬 Feedback Components

#### `Toast` + `Toaster` — Notifications

**Props**: (see hooks/use-toast.ts)

**Examples**:
```typescript
import { toast } from "sonner";

toast.success("Movie added to watchlist!");
toast.error("Failed to load movies");
toast.loading("Loading...");
```

**Usage**: User feedback, notifications

---

#### `Collapsible` — Expandable Section

**Props**:
```typescript
interface CollapsibleProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
```

**Examples**:
```typescript
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const [open, setOpen] = useState(false);

<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger>Show More</CollapsibleTrigger>
  <CollapsibleContent>Additional content</CollapsibleContent>
</Collapsible>
```

**Usage**: Expandable details, spoiler content

---

#### `Accordion` — Multiple Collapsibles

**Props**:
```typescript
interface AccordionProps {
  type?: "single" | "multiple";
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}
```

**Examples**:
```typescript
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

<Accordion type="single">
  <AccordionItem value="item-1">
    <AccordionTrigger>Cast</AccordionTrigger>
    <AccordionContent>Actor names...</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Details</AccordionTrigger>
    <AccordionContent>Movie details...</AccordionContent>
  </AccordionItem>
</Accordion>
```

**Usage**: FAQs, movie details sections

---

#### `Calendar` — Date Picker

**Props**:
```typescript
interface CalendarProps {
  selected?: Date;
  onSelect?: (date: Date) => void;
}
```

**Examples**:
```typescript
import { Calendar } from "@/components/ui/calendar";

const [date, setDate] = useState<Date>();

<Calendar mode="single" selected={date} onSelect={setDate} />
```

**Usage**: Date selection, event scheduling

---

### 📊 Data Display Components

#### `Table` — Data Table

**Props**: Component structure

**Examples**:
```typescript
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Movie</TableHead>
      <TableHead>Year</TableHead>
      <TableHead>Rating</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {movies.map(movie => (
      <TableRow key={movie.id}>
        <TableCell>{movie.title}</TableCell>
        <TableCell>{movie.year}</TableCell>
        <TableCell>{movie.rating}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

**Usage**: Movie lists, data display

---

#### `Carousel` — Image Carousel

**Props**:
```typescript
interface CarouselProps {
  opts?: {
    align?: "start" | "center" | "end";
    loop?: boolean;
  };
}
```

**Examples**:
```typescript
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

<Carousel>
  <CarouselContent>
    {items.map(item => (
      <CarouselItem key={item.id}>
        <img src={item.image} />
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

**Usage**: Image galleries, movie carousels

---

#### `ScrollArea` — Custom Scrollbar

**Props**:
```typescript
interface ScrollAreaProps {
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-[200px]">
  {/* Long content */}
</ScrollArea>
```

**Usage**: Custom scrolled areas

---

#### `ToggleGroup` — Button Group

**Props**:
```typescript
interface ToggleGroupProps {
  type?: "single" | "multiple";
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}
```

**Examples**:
```typescript
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

<ToggleGroup type="single" value={view} onValueChange={setView}>
  <ToggleGroupItem value="list">List</ToggleGroupItem>
  <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
</ToggleGroup>
```

**Usage**: View toggle, filter options

---

#### `Toggle` — Single Toggle Button

**Props**:
```typescript
interface ToggleProps {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}
```

**Examples**:
```typescript
import { Toggle } from "@/components/ui/toggle";

const [liked, setLiked] = useState(false);
<Toggle pressed={liked} onPressedChange={setLiked}>❤️</Toggle>
```

**Usage**: Like/favorite buttons, feature toggles

---

#### `Resizable` — Resizable Panels

**Props**: Component structure

**Examples**:
```typescript
import { Resizable, ResizableHandle, ResizablePanel } from "@/components/ui/resizable";

<Resizable>
  <ResizablePanel>Left panel</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Right panel</ResizablePanel>
</Resizable>
```

**Usage**: Adjustable layouts

---

#### `Chart` — Data Chart

**Props**: (Recharts integration)

**Examples**: (See Recharts documentation)

**Usage**: Analytics, statistics

---

### 🎯 Utility Components

#### `Kbd` — Keyboard Key

**Props**:
```typescript
interface KbdProps {
  children?: React.ReactNode;
}
```

**Examples**:
```typescript
import { Kbd } from "@/components/ui/kbd";

Press <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd> to save
```

**Usage**: Keyboard shortcut documentation

---

#### `Sonner Toast` — Advanced Notifications

Already documented in hooks section.

---

## 🎬 FEATURE COMPONENTS

Feature components combine UI primitives with business logic specific to Nepali Cinema.

### Movie Components (`src/components/movies/`)

#### `MovieCard` — Single Movie Card

**Purpose**: Display a single movie in a grid/list

**Props**:
```typescript
interface MovieCardProps {
  movie: Movie;
  onSelect?: (movieId: string) => void;
}
```

**Features**:
- Poster image with hover effect
- Movie title and year
- Star rating display
- "Add to Watchlist" button
- Animation on hover

**Example**:
```typescript
import { MovieCard } from "@/components/movies/MovieCard";

<MovieCard 
  movie={movie}
  onSelect={(id) => navigate(`/movie/${id}`)}
/>
```

---

#### `MovieCarousel` — Horizontal Movie Slider

**Purpose**: Display multiple movies in a scrollable carousel

**Props**:
```typescript
interface MovieCarouselProps {
  movies: Movie[];
  title?: string;
  onMovieSelect?: (movieId: string) => void;
}
```

**Features**:
- Horizontal scrollable list
- Previous/Next buttons
- Smooth animations
- Responsive on mobile

**Example**:
```typescript
import { MovieCarousel } from "@/components/movies/MovieCarousel";

<MovieCarousel 
  title="Trending Now"
  movies={trendingMovies}
  onMovieSelect={(id) => navigate(`/movie/${id}`)}
/>
```

---

#### `MovieGrid` — Movie Grid with Filtering

**Purpose**: Display movies in a grid layout with filtering/sorting

**Props**:
```typescript
interface MovieGridProps {
  movies: Movie[];
  columns?: number;
  onMovieSelect?: (movieId: string) => void;
  onFilter?: (filters: FilterOptions) => void;
}
```

**Features**:
- Responsive grid layout
- Filter controls
- Sort options
- Empty state handling

**Example**:
```typescript
import { MovieGrid } from "@/components/movies/MovieGrid";

<MovieGrid 
  movies={filteredMovies}
  columns={3}
  onMovieSelect={(id) => navigate(`/movie/${id}`)}
/>
```

---

#### `RatingStars` — Star Rating Display

**Purpose**: Display movie rating as star icons

**Props**:
```typescript
interface RatingStarsProps {
  rating: number;      // 0-5
  votes?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}
```

**Features**:
- Displays 5 stars based on rating
- Show vote count
- Optional interactive (for user rating)

**Example**:
```typescript
import { RatingStars } from "@/components/movies/RatingStars";

<RatingStars rating={4.5} votes={12500} />
```

---

### Hall Components (`src/components/halls/`)

#### `HallCard` — Cinema Hall Card

**Purpose**: Display a single cinema hall with details

**Props**:
```typescript
interface HallCardProps {
  hall: Hall;
  onSelect?: (hallId: string) => void;
  showShowtimes?: boolean;
}
```

**Features**:
- Hall name and location
- Distance information
- Number of screens
- Amenities list
- Showtimes display

**Example**:
```typescript
import { HallCard } from "@/components/halls/HallCard";

<HallCard 
  hall={hall}
  showShowtimes={true}
  onSelect={(id) => selectHall(id)}
/>
```

---

### Layout Components (`src/components/layout/`)

#### `Layout` — Main Page Wrapper

**Purpose**: Consistent page layout with navbar, footer, content

**Props**:
```typescript
interface LayoutProps {
  children?: React.ReactNode;
  showFooter?: boolean;
}
```

**Features**:
- Top navigation bar
- Main content area
- Footer
- Responsive for mobile/desktop

**Example**:
```typescript
import { Layout } from "@/components/layout/Layout";

export default function MyPage() {
  return (
    <Layout>
      <div>Page content</div>
    </Layout>
  );
}
```

---

#### `Navbar` — Top Navigation Bar

**Purpose**: Application header with navigation and search

**Props**:
```typescript
interface NavbarProps {
  onSearch?: (query: string) => void;
}
```

**Features**:
- Logo/branding
- Navigation links
- Search input
- User menu (if logged in)
- Mobile hamburger

**Example**: Auto-included in Layout

---

#### `MobileNav` — Mobile Navigation Menu

**Purpose**: Mobile-specific navigation (hamburger menu)

**Props**: Internal component, auto-used in responsive Navbar

---

#### `Footer` — Page Footer

**Purpose**: Application footer with links and info

**Props**: None

**Features**:
- Links to pages
- Copyright info
- Social links (if applicable)

**Example**: Auto-included in Layout

---

## 📖 Component Usage Patterns

### Pattern 1: Controlled Component
```typescript
const [value, setValue] = useState("");
<Input value={value} onChange={(e) => setValue(e.target.value)} />
```

### Pattern 2: Uncontrolled Component
```typescript
<Input defaultValue="initial" />
```

### Pattern 3: Conditional Rendering
```typescript
{isLoading ? <Skeleton /> : <MovieCard movie={movie} />}
```

### Pattern 4: With Callbacks
```typescript
<Button onClick={() => handleClick()}>Action</Button>
```

### Pattern 5: Composition
```typescript
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

---

## 🎨 Styling Components

All components use **Tailwind CSS** classes. To customize:

```typescript
import { Button } from "@/components/ui/button";

// Use className for custom styles
<Button className="bg-red-500 hover:bg-red-600 w-full">
  Custom Button
</Button>
```

---

## ✅ Best Practices

1. **Use Feature Components** → For main content
2. **Combine UI Primitives** → For custom layouts
3. **Import from @/components/ui** → Consistent paths
4. **Props** → Define interfaces for type safety
5. **Accessibility** → Use semantic HTML (labels for inputs, etc.)
6. **Loading States** → Show Skeleton while loading
7. **Empty States** → Show helpful message when no data

---

**Next**: Read [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md) to learn about data hooks! 🎣
