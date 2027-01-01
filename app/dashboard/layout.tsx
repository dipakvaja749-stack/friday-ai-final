// // // // import { AppSidebar } from "@/components/app-sidebar"
// // // // import {
// // // //   Breadcrumb,
// // // //   BreadcrumbItem,
// // // //   BreadcrumbLink,
// // // //   BreadcrumbList,
// // // //   BreadcrumbPage,
// // // //   BreadcrumbSeparator,
// // // // } from "@/components/ui/breadcrumb"
// // // // import { Separator } from "@/components/ui/separator"
// // // // import {
// // // //   SidebarInset,
// // // //   SidebarProvider,
// // // //   SidebarTrigger,
// // // // } from "@/components/ui/sidebar"

// // // // export default function DashboardLayout({
// // // //   children,
// // // // }: {
// // // //   children: React.ReactNode;
// // // // }) {
// // // //   return (
// // // //     <SidebarProvider>
// // // //       <AppSidebar />
// // // //       <SidebarInset>
// // // //         <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
// // // //           <div className="flex items-center gap-2 px-4">
// // // //             <SidebarTrigger className="-ml-1" />
// // // //             <Separator
// // // //               orientation="vertical"
// // // //               className="mr-2 data-vertical:h-4 data-vertical:self-auto"
// // // //             />
// // // //             <Breadcrumb>
// // // //               <BreadcrumbList>
// // // //                 <BreadcrumbItem className="hidden md:block">
// // // //                   <BreadcrumbLink href="#">
// // // //                     Build Your Application
// // // //                   </BreadcrumbLink>
// // // //                 </BreadcrumbItem>
// // // //                 <BreadcrumbSeparator className="hidden md:block" />
// // // //                 <BreadcrumbItem>
// // // //                   <BreadcrumbPage>Data Fetching</BreadcrumbPage>
// // // //                 </BreadcrumbItem>
// // // //               </BreadcrumbList>
// // // //             </Breadcrumb>
// // // //           </div>
// // // //         </header>

// // // //         <div className="flex flex-1 flex-col p-4">
// // // //           {children}
// // // //         </div>
// // // //       </SidebarInset>
// // // //     </SidebarProvider>
// // // //   );
// // // // }

// // // import { AppSidebar } from "@/components/app-sidebar"
// // // import {
// // //   Breadcrumb,
// // //   BreadcrumbItem,
// // //   BreadcrumbLink,
// // //   BreadcrumbList,
// // //   BreadcrumbPage,
// // //   BreadcrumbSeparator,
// // // } from "@/components/ui/breadcrumb"
// // // import { Separator } from "@/components/ui/separator"
// // // import {
// // //   SidebarInset,
// // //   SidebarProvider,
// // //   SidebarTrigger,
// // // } from "@/components/ui/sidebar"

// // // export default function DashboardLayout({
// // //   children,
// // // }: {
// // //   children: React.ReactNode;
// // // }) {
// // //   return (
// // //     <SidebarProvider>
// // //       <AppSidebar />
// // //       <SidebarInset className="min-w-0">
// // //         <header className="flex h-14 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sm:h-16">
// // //           <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-4">
// // //             <SidebarTrigger className="-ml-1 flex-shrink-0" />
// // //             <Separator
// // //               orientation="vertical"
// // //               className="mr-1 data-vertical:h-4 data-vertical:self-auto sm:mr-2"
// // //             />
// // //             <Breadcrumb className="min-w-0">
// // //               <BreadcrumbList className="flex-nowrap">
// // //                 <BreadcrumbItem className="hidden md:block">
// // //                   <BreadcrumbLink href="#">
// // //                     Build Your Application
// // //                   </BreadcrumbLink>
// // //                 </BreadcrumbItem>
// // //                 <BreadcrumbSeparator className="hidden md:block" />
// // //                 <BreadcrumbItem className="min-w-0">
// // //                   <BreadcrumbPage className="truncate">
// // //                     Data Fetching
// // //                   </BreadcrumbPage>
// // //                 </BreadcrumbItem>
// // //               </BreadcrumbList>
// // //             </Breadcrumb>
// // //           </div>
// // //         </header>

// // //         <div className="flex flex-1 flex-col overflow-x-hidden p-2 sm:p-4">
// // //           {children}
// // //         </div>
// // //       </SidebarInset>
// // //     </SidebarProvider>
// // //   );
// // // }
// // import { AppSidebar } from "@/components/app-sidebar";
// // import { StreamProvider } from "@/components/stream-context";

// // import {
// //   Breadcrumb,
// //   BreadcrumbItem,
// //   BreadcrumbLink,
// //   BreadcrumbList,
// //   BreadcrumbPage,
// //   BreadcrumbSeparator,
// // } from "@/components/ui/breadcrumb";

// // import { Separator } from "@/components/ui/separator";

// // import {
// //   SidebarInset,
// //   SidebarProvider,
// //   SidebarTrigger,
// // } from "@/components/ui/sidebar";

// // export default function DashboardLayout({
// //   children,
// // }: {
// //   children: React.ReactNode;
// // }) {
// //   return (
// //     <StreamProvider>
// //       <SidebarProvider>
// //         <AppSidebar />

// //         <SidebarInset className="min-w-0">
// //           <header className="flex h-14 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sm:h-16">
// //             <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-4">
// //               <SidebarTrigger className="-ml-1 flex-shrink-0" />

// //               <Separator
// //                 orientation="vertical"
// //                 className="mr-1 data-vertical:h-4 data-vertical:self-auto sm:mr-2"
// //               />

// //               <Breadcrumb className="min-w-0">
// //                 <BreadcrumbList className="flex-nowrap">
// //                   <BreadcrumbItem className="hidden md:block">
// //                     <BreadcrumbLink href="#">
// //                       Build Your Application
// //                     </BreadcrumbLink>
// //                   </BreadcrumbItem>

// //                   <BreadcrumbSeparator className="hidden md:block" />

// //                   <BreadcrumbItem className="min-w-0">
// //                     <BreadcrumbPage className="truncate">
// //                       Data Fetching
// //                     </BreadcrumbPage>
// //                   </BreadcrumbItem>
// //                 </BreadcrumbList>
// //               </Breadcrumb>
// //             </div>
// //           </header>

// //           <div className="flex flex-1 flex-col overflow-x-hidden p-2 sm:p-4">
// //             {children}
// //           </div>
// //         </SidebarInset>
// //       </SidebarProvider>
// //     </StreamProvider>
// //   );
// // }
// import { AppSidebar } from "@/components/app-sidebar";
// import { StreamProvider } from "@/components/stream-context";

// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbList,
//   BreadcrumbPage,
// } from "@/components/ui/breadcrumb";

// import { Separator } from "@/components/ui/separator";

// import {
//   SidebarInset,
//   SidebarProvider,
//   SidebarTrigger,
// } from "@/components/ui/sidebar";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <StreamProvider>
//       <SidebarProvider>
//         <AppSidebar />

//         {/* screen-height column: only the content area below scrolls */}
//         <SidebarInset className="h-svh min-w-0 overflow-hidden">
//           <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sm:h-16">
//             <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-4">
//               <SidebarTrigger className="-ml-1 shrink-0" />

//               <Separator
//                 orientation="vertical"
//                 className="mr-1 data-vertical:h-4 data-vertical:self-auto sm:mr-2"
//               />

//               <Breadcrumb className="min-w-0">
//                 <BreadcrumbList className="flex-nowrap">
//                   <BreadcrumbItem className="min-w-0">
//                     <BreadcrumbPage className="truncate">Friday AI</BreadcrumbPage>
//                   </BreadcrumbItem>
//                 </BreadcrumbList>
//               </Breadcrumb>
//             </div>
//           </header>

//           <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden p-2 sm:p-4">
//             {children}
//           </div>
//         </SidebarInset>
//       </SidebarProvider>
//     </StreamProvider>
//   );
// }
import { AppSidebar } from "@/components/app-sidebar";
import { StreamProvider } from "@/components/stream-context";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StreamProvider>
      <SidebarProvider>
        <AppSidebar />

        {/* dvh follows the mobile browser bar, so the input stays visible */}
        <SidebarInset className="h-dvh min-w-0 overflow-hidden">
          <header className="flex h-12 shrink-0 items-center gap-2 border-b border-zinc-800 bg-background/90 px-2 pt-[env(safe-area-inset-top)] backdrop-blur sm:h-14 sm:px-4">
            <SidebarTrigger className="size-10 shrink-0 sm:size-8" />
            <Separator orientation="vertical" className="data-vertical:h-4 data-vertical:self-auto" />
            <span className="truncate px-1 text-sm font-semibold">
              Friday <span className="text-emerald-400">AI</span>
            </span>
          </header>

          <main className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-contain sm:px-4">
            <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col">
              {children}
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </StreamProvider>
  );
}